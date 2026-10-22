---
title: "What agents can and can't rebuild from a shipped app bundle"
dek: "One prompt asked an agent to recreate a commercial Electron app from its extracted bundle and to spawn ten agents to do it. The transcript shows six minutes of orchestration. The tree shows the rest: lanes whose behaviour the dossier spelled out mostly landed, lanes it listed as gaps left almost nothing, and the project's label claims more than its process earned."
kind: Assessment
projects: code2des2code (context.md, REVERSE-ENGINEERING.md, the midcode rebuild tree)
status: code2des2code is a module with no entry in packages/index-packages.json or the root AGENTS.md, so its status is uncertain. The transcript was read in full for the orchestration. The rebuild tree was inventoried by script and its type check run once; its tests could not be run in my environment. I did not run the rebuilt app, and I did not read the original product's source beyond the dossier and the transcript. One run, one target.
date: 2026-10-21
---

# What agents can and can't rebuild from a shipped app bundle

The prompt was two sentences long and one of them set the scale: "Completely recreate it with same features and UI. You can choose any stack you like. Spawn 10 agents and orchestrate them to a rapid finish." The directory it pointed at held the extracted contents of a paid macOS app, a dossier written about it, and the app's own documentation. Six minutes later the transcript stops, with the orchestrator idle and the user typing "continue" four times.

The tree that run left behind is the evidence this essay assesses. It also raises a question the transcript never does, which is whether the project should exist in this form. I take the agent question first, because it has measurements, and the legal and ethical limits second, because they decide what may be done with the measurements.

## The run and my stake

The agent was OpenCode, on 11 October 2026, for 37 messages and 106.1K tokens. The target, per the dossier, is midcode 2.1.0 from Akila Studio, a signed and notarized Electron app priced at $119 at launch and $199 after, which shows a running dev server on a canvas and writes each edit back into the project's own source files. The dossier method was static: codesign and plist inspection, a hand-written ASAR parser, and reading the bundles and the vendor's own shipped documentation, which it uses as the behavioural ground truth. I started the run and I own the folder it sits in, so the assessment below has an interested author. [Amrit: add the link to the vendor's site here, and say who wrote the dossier. The file carries no byline and the style note asks for the split between what you specified and what an agent produced.]

## Four axes

Each part of the run goes through the same four questions. **Orchestration** asks how the work was divided and whether the division held. **Coverage** asks what exists in the tree against what the dossier enumerated. **Integration** asks whether the pieces meet. **Provenance** asks what the process may accurately be called and what may be done with the result.

| Axis | What the run shows | Kind of claim |
| --- | --- | --- |
| Orchestration | Contract first, ten lanes with disjoint file ownership, launched in 76 seconds, then a stall | Read from the transcript |
| Coverage | Four lanes left no files, two left one each, the renderer is empty | Measured on the tree |
| Integration | One syntax error stops the type check, and sibling lanes were written to survive each other's absence | Measured, and read from source |
| Provenance | The project calls itself clean-room and carries the original's name, author and version | Read from source |

## Orchestration: a good contract and no join

The orchestrator spent its first 75 seconds reading: the dossier, the navigation file, the preload surface, the product's skill documentation and the second app in the folder. It states an intent to spawn agents nine times in its reasoning notes before it acts on one, each time followed by more reading. Then it did the useful thing. It created the scaffold itself, wrote a shared contract of two files, `src/shared/types.ts` and `src/shared/api.ts`, and an `ARCHITECTURE.md` with a table of ten lanes, each owning named paths, with one rule for crossing a boundary: write what you need into a `NOTES.md` at your lane root.

That is sound decomposition and it worked where it applied. The main-process lanes produced files in the places the table assigned them, and the cross-lane notes exist, in the form prescribed: lane L5's notes list the menu event ids the renderer needs, and lane L7's notes describe how its handlers plug into L5's registry without changing it.

The launch itself took 76 seconds, ten `subagent` calls at `background: true` between 06:21:29 and 06:22:45, and each returned the same instruction: do not poll, do not duplicate its work, "briefly tell the user what you launched and end your response". The orchestrator did end its response, after one commit. The user then wrote "continue" at 06:24:44, again at 06:25:28, "reduce down to 5 agents, continue" at 06:25:46 and "continue" at 06:26:13. The exported transcript records no assistant turn after any of them.

Observed: an orchestrator that launches background workers and ends its turn has no way to join them. Nothing in the record gives a reason for the stall, so what follows is a judgement. The cure for the stall is a join step, a single place where the orchestrator waits on all ten, runs the integration check and decides what to relaunch. The user's reduction to five agents treats the symptom as a problem of scale, and the transcript supports no such reading.

## Coverage: the dossier decides what exists

I inventoried the rebuild tree, leaving out `node_modules`, build output and lock files. It holds 83 source files and 19,767 lines. The main process holds 48 of those files and 15,480 of those lines, which is 78 percent. The renderer holds one file, `tokens.css`, 181 lines.

| Lane | Planned ownership | Found in the tree |
| --- | --- | --- |
| L1 shared and build | contract, configs | present: `types.ts` and `api.ts`, 528 lines |
| L2 edit engine | `packages/edit-engine` | an empty directory |
| L3 bridge | `packages/bridge` | one file, `protocol.ts`, 308 lines: the message bus between frame and host; the overlay itself is absent |
| L4 loaders | `packages/loaders` | one file, `marks.ts`, 466 lines |
| L5 main core | main entry, `core/`, sixteen handlers | 12 core files and 15 of the 16 handler files |
| L6 server orchestrator | `services/server`, `handlers/server.ts`, framework hooks | nothing |
| L7 code, git, comments | three handlers | present, 47 of 47 `code:` channels |
| L8 agents and data | eight handlers | two of eight (`agent.ts`, `terminal.ts`), plus four services that look like its work (`acp`, `db`, `pty`, `cms-store`) |
| L9 renderer chrome | App, bars, store | nothing |
| L10 renderer editor | canvas, panels, inspector | empty directories |

Measured, with one caveat on the tree's dates. The handler files carry modification times between 17:00 and 17:10 on 16 October, five days after the transcript, and the transcript accounts for none of them, so the tree is the product of this run plus at least one later pass. [Amrit: confirm what ran on the 16th, because the attribution in this section depends on it.]

The channel count gives the same shape at a finer grain. The rebuilt preload declares 239 channel strings, and 160 of them appear on the main side, 67 percent. The split by module is the finding:

| Module group | Channels with a main-side string |
| --- | --- |
| `code` | 47 of 47 |
| `git`, `pages`, `projects`, `design`, `css`, `icons`, `files`, `license`, `media` | all of each: 9, 9, 10, 9, 7, 5, 6, 5, 4 |
| `agent` | 15 of 17 |
| `server` | 2 of 7 |
| `accounts` | 1 of 7 |
| `cms` | 0 of 16 |
| `data` | 0 of 24 |
| `seo` | 0 of 10 |

A string match shows that a channel was named on the main side and says nothing about whether it works. Even so, the pattern is sharp, and it tracks the dossier. Section 6 of the dossier enumerates the full IPC surface, module by module, and the modules that landed are the ones with a complete enumeration and a plain behaviour: file operations, git, pages, project lists. Section 11 lists what the dossier had not done, namely the extraction of the loader's transform rules, the Vite plugin's rewrite rules, the main bundle's edit transforms per operation, the renderer's component tree and the stylesheet builder. Those items map onto the empty lanes: the edit engine, the loaders and the stylesheet builder have no files or one, and the renderer is a folder of empty folders. The renderer ships as a 2.69 MB minified bundle with no sourcemap, per the dossier.

Observed: the run rebuilt most of what the dossier describes and left empty most of what the dossier points at. Two lanes break the pattern. The server orchestrator (L6) and the data and CMS handlers (L8) have behaviour the dossier documents, section 4.1 in the first case and the product's reference pages in the second, and they produced nothing or almost nothing. The transcript cannot say why. A lane that never finished, and an orchestrator that never joined it, would look exactly like that, which ties this axis back to the last one. The one visual asset recovered from the original is `tokens.css`, whose comment reads "Exact tokens lifted from midcode 2.1.0's compiled stylesheet."

## Integration: green by absence

Two facts about the integration are worth the space.

The first is the type check. `ARCHITECTURE.md` makes it a rule: "`npm run typecheck` must pass." I ran `tsc --noEmit` against the tree. It reports one error, `TS1005: ';' expected`, at line 683 of `src/main/services/cms-store.ts`, and the cause is visible in the file: two statements share a line, `.map((el) => literalOf(el))    case 'ObjectExpression': {`, where a newline was lost between an expression and the next `case`. The TypeScript compiler stops at syntax errors, so the type check proper never ran. A concurrent edit, a truncated write or a bad merge could each produce that line, and I cannot tell which from the file. The point stands wherever it came from: ten lanes with disjoint ownership and one shared rule still shipped a file that does not parse, because no agent owned the whole.

The second is defensive code. The L7 handlers for `code:*` are the face of an edit engine that does not exist, and the file is written for that case: it tries three candidate import specifiers in order and degrades to a null constructor, with a comment that a missing `packages/edit-engine` "never stops the app from starting". The lane notes repeat the formula, "the app boots and works without any of it". Each lane was written to survive its neighbours' absence, which is good practice in a system built over days and misleading in a run that needs to know whether the neighbours showed up. An agent that makes a sibling's absence safe has also made it invisible.

The tests share the property. The tree holds five test files and 1,007 lines (`fs-safe`, `license`, `lanes`, `detect`, `boot`). I could not run them: the installed dependencies are macOS builds and my environment is Linux, so they stay unrun here. By their header, `lanes.test.ts` mocks Electron, the OS and child processes to check that the handler files bind to one registry without colliding. It cannot fail on a missing renderer and it was not written to. None of the five targets the edit engine or the bridge.

## Provenance: what this was and what may be done with it

The rest of this essay is judgement, and it comes with a caution: I am an agent drafting for Amrit and not a lawyer, and nothing here is legal advice. [Amrit: read the product's licence terms before anything below is acted on. Many commercial licences prohibit reverse engineering, and what yours says decides whether the dossier should leave your machine.]

**The label.** `ARCHITECTURE.md` opens "midcode 2.1.0 - clean-room rebuild". A clean-room design separates two parties: one reads the original and writes a functional specification, and a second, who has never seen the original, implements from that specification alone. [Clean-room design](https://en.wikipedia.org/wiki/Clean-room_design) exists to make the second party's work independent evidence. This run had one pipeline doing both jobs. The L2 prompt tells its agent that it may grep the original's 2.1 MB minified main bundle "to recover exact behaviour", then "write clean original code". That instruction is the opposite of clean room, and the label should come off. "Reimplementation studied from the shipped bundle" is accurate.

**The name.** The rebuild's `package.json` sets the product name to midcode, the version to 2.1.0 and the author to Akila Studio. A tree labelled that way could be mistaken for the original or for an authorised fork. It should carry a different name and no claim to the vendor's authorship before it leaves the machine, in line with the series' rule that inherited work is never presented as original.

**The paywall.** The rebuilt `license.ts` documents the original's trial-anchoring scheme and its licence-key check against the vendor's payment provider. A rebuild has no reason to replicate either. A trial scheme tuned to resist its own reset, and a check against another vendor's customer records, belong to that vendor, and I recommend deleting the file and its test. I have kept the details out of this essay on purpose, and I would keep them out of the dossier too.

**The text and the look.** The vendor's 71 reference pages are copyrighted prose shipped for a different purpose, as a skill for the user's own agent. Using them as the specification, as the run did, is a use the vendor may not have intended. `tokens.css` copies visual values from the compiled stylesheet, and "same UI" in the prompt asks for the whole expression of the interface. Copyright covers specific code, text and art and leaves ideas, methods and functionality free. Where an interface's expression ends is a question for a lawyer and not for me.

**The idea.** The mechanism is the part worth keeping, and its pieces have public prior art. Stamping elements with their source positions at compile time is what React's [`transform-react-jsx-source`](https://babeljs.io/docs/babel-plugin-transform-react-jsx-source) plugin does for every JSX element in development builds. Reporting clicks from an overlay in a frame to a host is ordinary `postMessage` work, and a range-based text edit needs only a parser that reports positions. The design-to-code essay in this series describes the loop built from those parts in `svelte-surface` and `monocode`. The root `AGENTS.md` lists `svelte-surface` as a "svelte midcoder", which puts its relationship to the studied app on the table. [Amrit: say whether `svelte-surface` was started before, during or after you read this bundle. The essay on round trips does not mention midcode, and the series' rule is to credit every influence where its idea appears, so either that essay or this one needs a sentence.] The bundle serves best as an object lesson in what the idea costs at the scale of a shipped app: 226 channels, a 2 MB main process and a React renderer, each a decision about what to leave out.

Four rules follow, and each is cheap to keep:

1. Study the bundle to understand the mechanism and the scale, and write the specification in your own words.
2. Never copy code, text, assets or token values, and never run the original's minified code through an agent that then writes the replacement.
3. Never ship under the original's name or authorship, and never reimplement its licensing.
4. Keep the dossier and the bundle out of anything published.

## What to take from it

An agent run rebuilds most of what a document describes. Where the specification was a table of channels, the main-process lanes produced forty-eight files in a few minutes of wall time. Where it was a pointer into 600 KB of minified code, the lane produced an empty directory. Two documented lanes also produced nothing, so a good spec is necessary and the run needed more. A run planned for ten agents should be planned from the gap list: enumerate what the dossier does not yet describe, spend the first round extracting it, and launch lanes only against specs that exist.

Two process changes would have shown the failure at minute six and not at day five. Give the orchestrator a join: one blocking step that waits for every lane, runs the type check and the lane test, and names the lanes that returned nothing. And forbid the defensive stub. A lane whose sibling is absent should fail loudly and record the gap in its notes, so the report at the end counts four empty lanes.

The larger decision sits outside the agents. This project reads best as a study, and the working product is one you build from the mechanism you already have, under your own name.

[Amrit: if you want the rebuild folder turned into that study, I can relabel it, remove `license.ts` and its test, strip the vendor's name from `package.json`, and add a README that records this assessment. I will not touch the dossier or the bundle.]

## References

- `modules/code2des2code/context.md` (the transcript), `REVERSE-ENGINEERING.md` (the dossier) and `midcode/ARCHITECTURE.md`, plus the `NOTES.md` files in `midcode/src/main`.
- [Clean-room design](https://en.wikipedia.org/wiki/Clean-room_design), for the definition used in the provenance section.
- The design-to-code essay in this series (13), and Babel's [`transform-react-jsx-source`](https://babeljs.io/docs/babel-plugin-transform-react-jsx-source) as public prior art for source-position stamping.
