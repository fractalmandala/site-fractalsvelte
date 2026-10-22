---
title: "Persistent bots with a self: designing a multi-bot kernel on durable state"
dek: "A bot is a row in a document that many conversations point at. The data model, the two-tier memory algorithm and the policy wrapper of the multibots kernel, run against its own tests, with two measurements the documentation does not contain."
kind: Guide
projects: multibots (modules, docs/BOTS-KERNEL.md), sabha (modules, specification), opendots-gpui / Loka (modules, specification)
status: multibots - module, private seed extracted from fractalgpui, 215 Bun tests across 23 files pass; sabha - specification only, no code; opendots-gpui - specification and plan; cuamy - not found in the tree
date: 2026-10-21
---

# Persistent bots with a self: designing a multi-bot kernel on durable state

After 4,000 messages, the memory view of a test bot contains twelve lines. Six are single recent messages. One is a level-2 line that stands for eight messages. Four are level-3 lines that stand for 24, 64, 64 and 64. The first is a single line, level 16 in the hierarchy, that summarises 3,770 messages. The view is under its 2,000-character budget, the database is 442 KB, and the whole run took 17 seconds on a Linux virtual machine with no network and a fake summariser. I did not set out to produce that picture. It fell out of a benchmark I wrote to find out why a test in the `multibots` module was timing out, and it describes the design of the module better than a paragraph of prose could: a bot that remembers everything in constant space remembers the oldest 94 percent of its life in one sentence.

`multibots` is the seed of that design. Its README calls it "a standalone copy of the bot kernel extracted from fractalgpui", the complete working implementation of multiple long-lived bot identities that own many chats, built on three packages from the pi project (`pi-durable`, `pi-ai`, `chord`, all pinned at 1.0.2). The code-level reference is `docs/BOTS-KERNEL.md`, 796 lines that cover every module and constant. This guide reads the kernel through that document and checks the document against the code and the tests.

## A bot is a document row

The central decision comes first, in the document's "big picture" list: sessions are conversations, bots are long-lived identities, and the two meet through a pointer. A session records `SessionMeta.botId`. A bot's configuration sits in a session-scoped singleton document called `fractal.bots` (`BotsDoc`), apart from the sessions document `fractal.sessions`. Everything a prompt needs about a bot is in that one document, so editing a bot changes every one of its sessions at once, and the transcript is never rewritten.

Think of what the alternative looks like. If each conversation carried a copy of the persona, changing a bot's tone would mean touching every old transcript, or leaving old conversations on an older self. Keeping the identity outside the conversation and injecting it at prompt time as system sections gives a bot continuity across chats for free. The pi-durable store underneath is SQLite (`<data_dir>/pi/agent.sqlite`), so documents and conversation entries commit transactionally and survive restarts.

The stored shape is `BotMeta`. Identity (`name`, `role`, `mission`, `createdAt`) is locked after creation and changes only through `setIdentity(..., confirm=true)`. Character (`tone`, `verbosity`, `traits`, `addressUserAs`, `notes`) is editable. Capabilities are four booleans: `shell`, `fileWrite`, `browser` and `agentEditsCharacter`. A memory configuration holds the knobs discussed below. A profile holds facts. The row also records `roles` (ids into a catalogue), `plugins`, a default `workspace`, timestamps and an `archived` flag.

The validation approach deserves a mention because it avoids a dependency. `PERSONALITY_SCHEMA` is a JSON Schema in the 2020-12 vocabulary with `additionalProperties: false` on every object, and `schema.ts` is a hand-written validator of 52 lines that supports exactly the keywords the schema uses: `type`, `const`, `enum`, length and range limits, `required`, `properties`, `items`. Errors read like paths (`$.character.tone: must be one of ...`). The same schema feeds the editor's option lists, through `characterOptions()`, so a new tone added to the enum appears in the form without a second edit. One source of truth, no validator library.

Small deterministic helpers surround it. Bot ids are `bot_` plus ten crypto-random base36 characters. `slugify` lower-cases, normalises with NFKD, replaces anything outside letters and digits with a dash and caps the result at 40 characters, with `bot` as the fallback. An avatar fallback derives an initial and a hue from an FNV-1a hash of `"{id}:{name}"`, so a bot without an image has a stable colour. `diffValues(before, after)` returns leaf-level `{path, before, after}` records, which the editor shows in its Save-with-diff step. Edits are explicit saves, never silent mutations.

## Where the state lives

The kernel keeps state in three kinds of place, and the split is the second design decision. Anything conversational lives in pi-durable documents and entries: the bots document, the sessions document, approvals and todos. Anything per-bot but cross-session lives in files under `<data_dir>/bots/<id>/`: the temporal memory in `memory.sqlite`, the append-only `audit.jsonl`, a persistent Chromium `browser-profile/` and a `media/` folder for screenshots. A default working folder for each bot lives under `<data_dir>/botroom/<slug>/`, created with the bot, with a short suffix from the id when two slugs collide.

The reasoning for the memory file sits in the document: temporal memory spans sessions, so it is not a conversation document. A bot that chats in five sessions has one memory. When a bot is deleted, its sessions stay and detach, the bot extension is cleared from them, and `removeHome` is a separate decision. The test names in `store.test.ts` read as a specification of this lifecycle: duplicate copies the setup but not the sessions, delete keeps and detaches sessions, move-to-bot and back preserves them.

## Two tiers of memory

The kernel separates what must never be lost from what may be compressed. The first tier is the profile, in `profile.ts`: a small, always-present block of facts and preferences. Limits are explicit: 40 entries, 300 characters per text, a 40-character key matching `^[A-Za-z0-9][A-Za-z0-9_.-]*$`, and a byte cap from the bot's `profileCapBytes` (default 2,000). Every entry has a `by` field recording whether the user or the agent wrote it.

The agent's power over this tier is governed by one flag. When `memory.agentMayCommitProfile` is false, the default, a `profile_update` call with `commit` becomes a proposal, `propose` always proposes, and `remove` is refused. The user accepts or rejects proposals, and acceptance writes the entry as `by: 'agent'`, or throws and keeps the proposal when the profile is full. One pending proposal exists per key, and a later proposal replaces it. The result is a consent protocol in forty lines of pure functions: the bot can suggest what it should remember about you, and you decide.

The second tier is temporal memory, the lossy one, and it is where the numbers come from.

## The temporal memory algorithm

The contract, quoted from the code, is that a request equals `[tools][system][view][new message]`, where the view is a constant-size map of the whole chat. Every message becomes a leaf node in a SQLite table with columns for kind (`msg` or `merge`), level, time span, role, a unique `src` key (so recording is idempotent), a one-line summary, the raw text while pending, a parent pointer and a state of `pending`, `done` or `lost`.

A background summariser, the bot's configured model, writes one line of at most 512 bytes per message. The raw text, capped at 2,000 characters, is dropped once the line exists. The view is the set of root nodes, those without a parent, in time order. When the roots' combined size (the sum of line lengths plus 40 each) exceeds `viewBudgetChars` (default 8,000, minimum 2,000), `mergeGroup()` picks the oldest `fan` roots at the lowest level, outside the newest `keepRecent`, requires at least two, and asks the summariser to merge them into one coarser line one level up. The children get the new node as parent in one transaction.

Four rules keep it honest. A node still pending is never merged, so a broken summariser cannot corrupt history. At most `MAX_PENDING` (300) nodes can wait; beyond that the oldest are marked `lost` with the line "[message not summarized: the summarizer was unavailable]". A failure is stored as a message with a timestamp and shown in `status()`, and the view flags pending lines as "(not summarized yet)" with a 160-character excerpt of the raw text. Nothing is faked. And disk is bounded: `prune()` deletes the oldest children first, with 5 percent slack, then the oldest non-pending nodes, keeping the table under `maxNodes` (default 20,000). Zooming into a pruned node says so.

Two tools give the model navigation: `memory_zoom(id)` returns the children of a merge, and `memory_date('YYYY-MM-DD')` returns that day's message lines (up to 80) or the finest merged lines overlapping it.

The module is additive in the app. The full transcript is still sent, and `<memory_view>` is an extra system section. The known-gaps list says a view-only history mode is "undecided". That choice shapes everything about cost: with additive memory, the view costs tokens on top of the transcript and saves none, and its value is orientation and recall across sessions and beyond the context window.

### What the tests prove, and what they cost

The suite pins the behaviour well. `memory.test.ts` has nine tests, including a bound on the view across 400 messages with coarsening to at least level 2, `keepRecent` lines never merged, idempotence across a restart, honest failure and recovery through `retry()`, and a clipped view when merging is impossible. I ran the whole kernel suite with Bun 1.4.3: 215 tests in 23 files, all passing, in 26.5 seconds, using `--timeout 120000`.

With Bun's default five-second timeout, two tests fail. Both belong to "memory stays bounded on disk", and they ran for 3.7 and 19.4 seconds when given room. The `package.json` test script is plain `bun test ./src`, so on a machine as slow as my virtual machine, `npm test` reports two failures that vanish when the timeout is raised. I wrote a benchmark to find out whether the time grows faster than the input. It does not:

| Messages | Total | Per message | Nodes kept | Max level |
|---|---|---|---|---|
| 500 | 2.5 s | 4.9 ms | 663 | 6 |
| 1,000 | 4.3 s | 4.3 ms | 1,333 | 5 |
| 2,000 | 10.5 s | 5.2 ms | 1,425 | 9 |
| 4,000 | 17.5 s | 4.4 ms | 1,425 | 16 |

Cost per message holds near 4 to 5 milliseconds, which fits one durable SQLite write per summarised line and one transaction per merge on a virtual disk. Linear growth means the algorithm scales, and the timeout is an environment matter. Adding `{ timeout: 60_000 }` to the two bounded-disk tests, or a `bunfig.toml` with a longer default, would make the suite portable.

The last column holds the finding. Level should grow like the logarithm of the message count, about 6 for 4,000 messages at a fan of 4. The measured maximum level is 16. The reason is visible in `mergeGroup()`: when fewer than two eligible roots exist at the lowest level, the code folds the oldest coarse roots together instead. I counted the two paths by instrumenting a scratch copy. Of 1,348 merges across the 4,000-message run, 1,334 took the normal path and 14 took the fallback. Each fallback merge takes the head of history, the oldest root, and merges it with its neighbours, and the new node sits one level above the highest child. Fourteen fallbacks on top of two ordinary levels give the observed 16. The 3,770-message root is that chain. Whatever the first merges preserved has been re-summarised fifteen more times. Because `prune()` removes the lowest-level children first, the leaves under that chain are gone as well, and zooming into it reports pruned children.

None of this is a bug in the sense of failing a test, and the module is candid that the design is lossy. It is a decision worth making deliberately. A balanced policy would merge the oldest same-level group first and let the head grow in breadth, which keeps depth near the logarithm and keeps `memory_zoom` useful for longer. A different policy might pin the first few merge levels so that early facts, such as how a project began, survive. Which trade the product wants is an open question, and the benchmark makes it concrete.

## The policy wrapper

The second half of the kernel governs what a bot may do, and its centre is `guardTool`, a wrapper installed around the four built-in tools (bash, read, write, edit) through pi-durable's `wraps`. Sessions without a bot pass through unchanged. For each call the wrapper reads the session's meta and, when present, the bot, then proceeds in a fixed order that the document numbers one to eight.

First, a capability check for bots only: if `capabilityFor(tool.name)` is off, the call is refused, a `blocked` audit row is written, and no approval is created. Second, the access verdict from `classify(access, agentType, toolClass, hasWorkspace)`: `meta` tools always allow, no workspace refuses, `plan` and `ask` agent types refuse anything but reads, `supervised` allows reads and asks for writes and execution, `edits` allows writes and asks for execution, `full` allows everything. Third, confinement: plain sessions must stay inside their folder, with `outsideWorkspace` canonicalising the target and resolving the nearest existing ancestor for files not yet created, while bot sessions roam. Fourth, for bots, destructive detection may force an approval even under full access.

Fifth is the clause I would copy first into any agent system, audit before acting. A `before` row is written and fsynced, and if the write throws, the call is refused with the message "the audit log could not be written (...) so nothing was run". The log is append-only JSONL with a two-megabyte rotation to a single `.1` generation, and the append uses `openSync`, `appendFileSync` and `fsyncSync`. A tool that cannot be recorded does not run. Sixth, the tool runs, and a bot's result is capped. Seventh, when policy says ask, the wrapper commits a `fractal.approval` entry and a row in the `fractal.approvals` document, then waits for a decision, polling the live document every 250 milliseconds so that a vanished run counts as a denial. Eighth, `decideApproval` records the user's answer.

The caps are pragmatic: 32,000 characters per result, truncation on code-point boundaries preferring a line boundary, base64-looking runs of 2,000 or more characters stripped (the module names this the "pidots" failure mode), every image block replaced with a text note, oversized `details` dropped. A test confirms a 3 MB result is cut to the cap plus a short note. The audit, cap and destructive suites all pass.

### How good is the destructive detector

`classifyDestructive` is a pattern matcher ported from pibots' policy. It flags `write` on an existing file, and for `bash` a list of commands: `rm`, `rmdir`, `unlink`, `shred`, `truncate`, `dd`, `mkfs`, `mv`, `sudo`, `find -delete`, `git clean`, `git reset --hard`, `git checkout --`, `git push -f`, output redirection that is not append or `/dev/null`, and a pipe into a shell. The document calls it "intentionally conservative" and its tests record `grep -r rm .` as a known false positive.

I ran 25 commands through it to see the other direction. It flagged `rm -rf build`, `ls; rm -rf x`, `env rm -rf x`, `find . -exec rm {} +`, `git checkout -- .`, `mv a b`, `curl ... | sh` and `cat f > /etc/hosts`, as designed. It missed:

```
\rm -rf x                       /bin/rm -rf x
sed -i 's/a/b/' f.txt          cp a.txt b.txt
echo x | tee out.txt           git restore .
git stash drop                 git branch -D main
python3 -c "import shutil; shutil.rmtree('x')"
perl -e 'unlink glob q(*)'     chmod -R 000 .
docker system prune -af
```

For a bot under `full` access with the browser and shell capabilities on, this detector is the only thing between a model's decision and an irreversible command. A pattern list will always have holes, and the useful response is layering. First, normalise before matching: strip a leading backslash and any directory prefix from the command word, so `/bin/rm` and `\rm` match the `rm` rule, and treat `sed -i`, `tee`, `cp` and `git restore` as writes. Second, make the default posture for destructive-looking unknowns "ask" under `supervised`, and reserve `full` for users who accept that exposure. Third, pair the detector with the workspace boundary the kernel already has, since the bot's own `botroom` is where a mistake is cheapest. The audit-before-acting rule means every one of these calls leaves a record, which is the reason a bot's mistakes remain explainable.

## One kernel, two surfaces

The module ships its stores twice. `storage.svelte.ts`, `harness.svelte.ts` and `sessions.svelte.ts` are the originals, written for Svelte runes. `storage.ts`, `harness.ts` and `sessions.ts` are pure TypeScript ports with the same API, using Proxy-tracked writes and a `subscribe(fn)` method in place of `$state` mirrors. The README says why: the original filenames are kept for traceability, and the plain versions let hosts without Svelte use the kernel. Anyone planning a second copy should note the maintenance cost, since fixes land in two files.

## Who builds on it

Two specifications sit on top of the kernel, and a third consumer named in the brief did not turn up.

`modules/sabha` ("assembly") is a specification for a native macOS app that runs many persistent bots at once, each with a personality, a workspace, an optional browser driven over raw CDP and an optional Linux container with a VNC desktop. Its README states "Status: specification, no code yet". The harness it names is pi in a Bun sidecar called `botd`, "built from the multibots kernel". UI is GPUI on a Gram fork.

`modules/opendots-gpui` ("Loka") is a specification and plan for a native workspace of always-on specialist bots called Dots, with Spaces of editable pages and approvals before anything is saved. It describes itself as a clone of OpenDots with the web stack replaced, and says the concept and mechanics "were reverse-engineered from the OpenDots source".

[Amrit: please confirm OpenDots' licence and whether you have the authors' permission to build a clone from its source, and say what cuamy is and where it lives, since I could not find it in the monorepo or the package index.]

## Known gaps, and one more

The document's own list is short and specific. The kernel has no MCP client, so plugin servers are listed but never connected. Sessions detached from a bot cannot be imported into memory. Tab dragging to a separate window is missing. Rate-limit headers are parsed but not wired for Anthropic and OpenAI windows. Disk usage per bot is computed and not shown. Memory is additive, and a view-only mode is undecided. Playwright inside the live GPUI event loop was never verified in a window.

The measurements above add three. The suite needs a longer timeout to pass on slow disks. The merge policy chains summaries instead of balancing them. And the destructive detector has bypasses that a few lines of normalisation would close.

A bot with a self, in the end, is a small amount of structure: a locked identity, an editable character, a profile that only the user may extend, a memory that compresses on a schedule, and a wrapper that writes down what it is about to do before it does it. The document row holds the self. The audit log holds the history that the memory has already forgotten.
