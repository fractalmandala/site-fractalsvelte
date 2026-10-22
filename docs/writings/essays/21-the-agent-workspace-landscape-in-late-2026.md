---
title: "The agent-workspace landscape in late 2026: a hands-on survey"
dek: "Desktop apps that run Claude Code, Codex, OpenCode, Kimi and others side by side now come in two architectures and four licence postures. A source-level survey of table, PandaCode, Rtam, pifracta and the Cuamy traces on this machine: what each one runs on, which agents and protocols it speaks, where it keeps your sessions, and what it costs to fork."
kind: Survey
projects: table, pandacode-main, rtam, pifracta, cuamy
status: read at source level - READMEs, architecture documents, manifests, line and test-attribute counts, directory structure. None of the apps were launched; the GPUI and Tauri builds target macOS and the sandbox this survey ran in is Linux. Cuamy has no source on this machine, only the traces its installed app left behind.
date: 2026-10-21
---

# The agent-workspace landscape in late 2026: a hands-on survey

The coding agent has become a command-line program that every vendor ships, and the interesting product question has moved one level up. A developer in October 2026 may have Claude Code, Codex, Kimi Code and OpenCode installed at once, each with its own terminal session, its own login, its own way of showing a diff. The agent workspace is the desktop app that sits over all of them and gives the developer one window, one task list and one place to review what changed.

Four such apps live under the apps folder of this monorepo, and a fifth has left its fingerprints in the system library folders. This essay reads them against each other. Two of the four are other people's open-source projects, kept here as references: PandaCode, from the aicodeking organisation, and Rtam, from Wisnu Saputra. Two are Amrit's own: table, an MIT-licensed multi-device controller, and pifracta, a single-agent workbench grown out of the Zed lineage that essay 17 examined.

A caution on method before the comparison. "Hands-on" here means hands on the source: documentation, manifests, architecture notes, directory structure and counts. It does not mean hands on the running apps. All four target macOS first, two of them through a GPUI fork that composites native views, and the machine doing this survey runs Linux. Every claim below about behaviour is a claim about what the repository says the app does. A launch-and-drive pass belongs on the Mac, and I list it at the end.

## The four, in one table

| | table | PandaCode | Rtam | pifracta |
|---|---|---|---|---|
| Version read | 0.2.114 | 0.3.5 | 0.2.1 (released 2026-10-19) | 0.2.12 |
| UI substrate | GPUI (pinned fork) | Tauri 2, the system webview | GPUI (forked branch) | GPUI plus Zed's editor crates |
| Languages (lines) | Rust 492k, Swift 31k, TypeScript 9k | Rust 78k, TypeScript 42k | Rust 195k, TSX 44k, TypeScript 25k, Swift 4k | Rust 814k |
| Agents named | Claude Code, Codex, Cursor, Devin, Grok, Hermes, Pi, Antigravity | Claude Code, Codex, Kimi Code, OpenCode, GLM and MiMo through Claude, Antigravity, Grok Build | Amp, Claude Code, Codex, Cursor, Fx, Grok Build, Kimi Code, OpenCode, Pi and more | Pi only |
| Process model | Engine plus viewport; headed or headless | One app, a Rust backend behind a webview | Desktop is an RPC client of a daemon | One app |
| State | Loro CRDT documents, local or synced | SQLite, device-local | SQLite owned by the daemon, local | Sessions of the Pi agent |
| Multi-device | Optional, Cloudflare Durable Objects relay | None documented | None; the daemon boundary leaves room | None |
| Terminal | portable-pty and alacritty_terminal | portable-pty and xterm.js | alacritty_terminal | Zed's terminal crates |
| Browser pane | A browser fixture in the UI crate; I did not trace the surface itself | System webview created on navigation, element picker, screenshots | WKWebView child view | None |
| Licence | MIT | MIT with a fork-attribution clause | GPL-3.0 | Apache text in the root file, GPL-3.0-or-later declared in the workspace |
| Rust test attributes | 3,433 | 978 (plus a Playwright suite) | 1,209 | not counted |

The line counts come from `find` over source files, skipping `node_modules`, `target`, `dist` and any path with `vendor` in it. The test figures count `#[test]` and `#[tokio::test]` attributes, which is how many tests exist and says nothing about how many pass. pifracta's 814,275 lines of Rust are the Zed fork carried inside it; the app proper lives in two crates, `pifracta-pi` and `pifracta-rpc`.

## Two architectures

The columns split into two families, and the split is about where the agent's process lives relative to the window.

PandaCode puts everything in one process tree. A Tauri shell hosts a webview that renders plain TypeScript, with no React and no bundled Chromium, and a Rust backend launches each agent CLI directly, keeps tasks in a bundled SQLite database and gives each task a pseudo-terminal through `portable-pty` rendered by xterm.js. Its README makes the minimalism a feature: "no bundled Chromium, resident Node server, React runtime or embedded editor engine". The bargain is clear. The app is small and quick to start, it inherits the operating system's webview, and the web side of the stack carries the polish: the task board, the usage dashboards, the mockup sketcher.

table and Rtam both split the app into a backend that runs agents and a front end that shows them, and both give the split a name and a contract. In table the contract is the engine and the viewport. The engine runs agents, owns terminals, repositories and worktrees and hosts documents; it is "a pure Rust daemon, fully functional headless". The viewport is a GPUI window that speaks the same typed RPC whether the engine sits in the same process (over an in-memory duplex, "zero serialization shortcuts, so the boundary stays honest") or in a daemon across the network. In Rtam the contract is a versioned, authenticated WebSocket protocol in a crate of its own, `rtam-protocol`, with `rtam-core` running provider sessions and `rtam-client` as the only thing the desktop app depends on. Rtam's README states the consequence that matters: paths returned by the daemon always refer to the daemon host, and the desktop keeps only presentation state and a disposable preview cache.

The two-process design buys three things the single-process design finds hard. A session can outlive the window, since the daemon keeps running when the viewport closes. A second viewport can attach to a running engine, which table states outright: its embedded engine also serves the IPC port, so any other viewport can attach to the running app without a restart. And a headless host, a build server or a Linux box, can run agents for a window on another machine. The cost is a protocol that must be versioned and defended, which is why table's architecture document spends a section on trust boundaries between synced devices.

pifracta sits apart. It wraps one agent, the Pi coding agent, in a GPUI shell and attaches an editor surface. Its README is candid about its borrowings: the project "is a clone of Orbit", wraps the Gram editor, and the author apologises in print that using Gram "directly offends its very manifesto and reason for being", since an ultra-lean Zed fork "was exactly what this product needed". pifracta is closer to an IDE with a resident agent than to a workspace that hosts many.

## Which agents, and through what door

All four read the same fact off the market: the agents are already installed and already authenticated, and the workspace should borrow them and not replace them. PandaCode's providers document says it plainly: each CLI "owns its authentication; sign in using their official CLI or extension". Rtam says it detects CLIs automatically and uses "each provider's native structured protocol and session continuity".

Beneath that shared posture there are two doors. Some agents expose a bespoke programmatic surface: Claude Code's SDK with its initialization control request, Codex's `model/list` and thread calls, Pi's RPC channel. Others speak the Agent Client Protocol, ACP, a JSON-RPC dialect for editors to drive agents. The apps mix the two.

PandaCode drives Claude and Codex through their native interfaces and reaches Kimi, Antigravity and Grok Build through ACP. Its provider notes describe the care this takes: Kimi's model list is read with `provider list --json` without creating an ACP session, through "a typed whitelist" that discards credentials, with an 8-second deadline and a 1 MiB ceiling on output. Claude's discovery sends only an initialization request, with persistence, hooks and MCP startup switched off, so that listing models costs no inference. Rtam depends on the `agent-client-protocol` crate at version 2.0.0 and keeps a separate session module for each major provider, a dozen of them, from `claude_session` through `kimi_session` to `pi_session`, with an `acp_session` as the general case. table's harness crate has the same shape: directories for Claude, Codex, Cursor, OpenCode and Pi, and an `acp` module with sub-agent support and Devin and Antigravity specifics.

The pattern is that ACP covers the long tail and native protocols cover the head. The agents with the most users get hand-written adapters because ACP, as a common denominator, cannot express everything a first-party client can, such as a model catalogue with resolved model IDs or a goal mode. The newer agents arrive through ACP with a thin adapter and a capability check. A workspace that wants breadth must carry both, and the adapter count grows with every vendor that ships a CLI.

## Where the session lives

The deepest design difference sits in the state. PandaCode and Rtam keep sessions in SQLite on one machine, and say so: Rtam's "everything stays on your machine. No Rtam account or remote service required", PandaCode's "no account, no licence key and no telemetry". These are settled, honest local-first apps, and for a single developer on a single laptop they are enough.

table makes the other bet. Its session transcripts are Loro CRDT documents, one per chat, with the message parts stored as text containers so that streaming edits merge without conflict, plus a per-profile registry document that indexes spaces and chats. With sync off, the same documents persist locally. With sync on, they ride a relay on Cloudflare Durable Objects, one room per chat and one per device, and a second machine can follow or drive an agent that is running on the first. The README gives the user story in two lines: sign in on both devices, start an agent on one and "follow or drive it from another".

The architecture document handles the privacy question with unusual rigour. Authentication and workspace selection are separate state machines. The storage boundary, `Local`, `Synced` or `Development`, is captured once at engine startup and never re-resolved, "which prevents a sign-in, token refresh, or revocation from silently swapping databases". Signing in uploads nothing: "existing local sessions are never uploaded". The document also states the weak point itself, in the section on remote file trust: devices on one account are trusted peers, a peer can read and write ignored files on the owning device including `.env`, and hiding entries in the UI offers no protection, since the owning engine must enforce the policy for remote requests. Only sign in devices you trust is the README's phrasing, and the document makes clear why that sentence has to exist.

No other project in the set has this layer. For anyone who works from two machines the CRDT design is the reason to pick table. For anyone who does not, it is a cost: 3,433 test attributes and half a million lines of Rust sit behind a sync story the single-laptop user never touches.

## The window around the agent

An agent workspace earns its keep in the surfaces beside the transcript. Here the field converges on a short list: a terminal per task, a diff review, git and worktrees, a browser pane.

Terminals are the settled problem. table reaches for `portable-pty` to spawn the process and `alacritty_terminal` for the grid. Rtam uses `alacritty_terminal` 0.26 as well, and PandaCode, whose front end lives in a webview, pairs `portable-pty` with xterm.js instead. pifracta inherits Zed's terminal crates. There is no variety left to survey.

The browser pane is where the architectures diverge. PandaCode creates one system webview after the first navigation and destroys it when the tab closes, gives page content no application IPC permissions, and adds an element picker that hands the agent a CSS selector, a bounded text excerpt and a sanitised markup summary, labelled as untrusted content in the message. Screenshots come from WKWebView's viewport snapshot, capped at four per turn, 5 MiB each. For a webview app this is natural, since the browser is just another webview.

For a GPUI app the same feature is a hard problem, and it shows in the manifests. Rtam's desktop crate pulls GPUI from a forked branch named `waku-webview`, with a comment saying the fork lets GPUI composite menus and tooltips above native child views, the browser surface's WKWebView among them. table's comment on its own GPUI dependency says the same thing in different words: its fork "composites deferred GPUI content above native macOS views". Two projects, independently, forked the same GPU toolkit to solve the same stacking problem, because a GPU-drawn menu cannot cover a native view that the operating system composites above it. The cost is a permanent fork: both projects now track a GPUI that upstream does not carry.

[Amrit: table's Cargo.toml comment attributes its GPUI to fractalmandala/zui, extracted from wingleeio/zed, but the dependency URL points at zeronsh/zui. One of the two is stale. Which repository is the source of truth for that fork?]

## The licence ledger

The four apps rest on four different legal footings, and the footings constrain what can be borrowed.

PandaCode uses MIT with one addition: forks that are used commercially or released publicly must say "This is a fork of PandaCode" and link to the repository. That clause matters for anyone who treats it as a reference to copy from. Rtam is a fork itself. Its notice states that it forks Waku, created by egoist and licensed under GPL-3.0, with the new author's modifications starting on August 31, 2026, and it carries GPL-3.0 forward. Any code taken from Rtam inherits that licence. table's licence is MIT, with copyright to Amrit. pifracta has the knot that essay 17 already described: the root `LICENSE` is Apache-2.0 text while the workspace manifest declares `GPL-3.0-or-later`. A reader of the repository cannot tell which one governs.

[Amrit: pifracta's licence needs one decision. The Zed-derived crates are GPL-3.0-or-later, so the Apache root file looks wrong for them. Say which you intend and I will draft the corrected files.]

## Cuamy, from its traces

The fifth entry has no source here. What exists is what the installed app left in the user library: a preferences file, an HTTP cache and an HTTP storage database, all under the bundle identifier `app.cuamy`. The preferences file is a binary property list, and reading its strings gives a few facts. The window state names `Cuamy.RootView` and `Cuamy.AppModel`, so the app is SwiftUI, and the split-view and settings window records show a sidebar navigation layout with a separate settings window. The saved settings include a base URL pointing at an OpenCode OpenAI-compatible inference endpoint and a model name, `kimi-k3`. The application itself did not appear in the Applications folder visible to this session.

That is the whole record, and it is thin. It suggests a native Swift client that talks to a hosted OpenAI-compatible endpoint, which would make it a different kind of product from the other four: a client of a model service, where they are hosts for agent programs. I will not guess further.

[Amrit: Cuamy is a gap in this survey. If you point me at its source or a build, I can place it in the table. Until then it stays a footnote.]

## What the field leaves open

Reading the four together shows where nobody has landed yet.

Every project treats the agent as a process to be borrowed, but none of them owns what the agent should know about the workspace. The transcript, the diff and the worktree belong to the app, while the agent's own memory, its skills and its project instructions remain files in the repository, edited by hand. A workspace that carried the same instructions across Claude, Codex and Kimi, translating between each one's file conventions, would solve a problem every user of two agents has today. table's engine has a `skills.rs`, Rtam's core has a `skills.rs`, and pifracta ships an `agent/skills` folder, so all three have started, and none documents a shared format.

The native-view stacking problem has no clean answer. Forking the GPU toolkit works, and it ties each project to a fork that must be rebased by hand. A webview app sidesteps the problem and pays in a heavier front-end story. Which cost is lower depends on how much of the product is browser pane.

Finally, multi-device sync exists in one project, and it is the one with the longest security caveat. The caveat is honest and correct, and it reveals the shape of the unsolved part: trust between a user's own machines is a policy, and the policy has to live in the engine that owns the files.

## What to take from it

The category has settled on borrowing agents instead of embedding them, and on two architectures: one process with a webview (PandaCode) or a daemon with a viewport (table, Rtam). The daemon design pays for sessions that outlive the window and for a second device, and it costs a protocol to maintain. Terminals are a solved problem and the browser pane is the live one. Licences differ more than the features do, and the differences decide what can be borrowed: MIT with a fork clause, GPL-3.0 inherited from Waku, MIT, and a tangle in pifracta that needs one decision.

For this monorepo the practical reading is that table already holds the design the others lack, the headless engine with CRDT-backed sessions, and Rtam is the closest peer on protocol shape, with a cleaner crate split between protocol, core and client that table's `proto`, `rpc` and `client` crates could be compared against. The next step I would take is a driven pass on the Mac: launch each app, start the same task in each, and time the first token, the idle memory and the cost of a second agent in the same window. The numbers in this essay came from reading. The comparison deserves measurements.
