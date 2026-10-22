---
title: "Forking Zed: what you keep, what you cut, and what it costs"
dek: "Three editors in the monorepo descend from Zed by two routes, through Wu and through Gram, and a fourth project plans a fifth fork. Measured from the trees and the git history: what a fork removes in its first week, what it can never remove, and the bill that arrives afterwards."
kind: Review
projects: fracoder, fracoder2, pifracta, sabha (planned)
status: fracoder - 164 crates, 1.01M lines of Rust, 12 commits, Zed via Wu; fracoder2 - 136 crates, 682k lines, no git history, Gram lineage; pifracta - 137 crates, 813k lines, 2 commits, Gram lineage with a 137k-line agent workbench beside it; sabha - specification only. Nothing was compiled for this essay; the Linux sandbox cannot build GPUI for macOS, and the local target directories are empty or nearly so.
date: 2026-10-21
---

# Forking Zed: what you keep, what you cut, and what it costs

A fork of Zed begins with a number, and the number is large. When Fracoder was born on 13 October 2026, its first commit imported a tree of 3,098 files and 1,167,060 lines. That commit holds Wu, which is itself Zed with the collaboration layer and the built-in AI taken out, and it already contains 168 crates. Everything the editor will ever be sits inside that first commit. The remaining work is subtraction, addition and, for as long as the fork lives, a standing argument with a codebase that someone else is still writing.

Four projects in this monorepo take part in that argument. Fracoder is a fork of Wu, which is a fork of Zed. Fracoder2 and pifracta descend from Gram, a different fork of Zed with a manifesto of its own. Sabha is a specification for a fifth application that will fork Gram again. The four share a premise: that GPUI, Zed's Rust UI framework, and Zed's editor stack are worth owning because the alternatives are a web view or a rewrite. They differ in how much of the parent they kept, and the differences are measurable.

## The family tree

The README of each project names its parent, and the crate lists confirm the claim, though in one case they contradict it.

| Project | Parent | Crates | Rust files | Rust lines | Lockfile packages | Git commits |
|---|---|---|---|---|---|---|
| fracoder | Wu, from Zed | 164 | 1,215 | 1,012,041 | 1,290 | 12 |
| fracoder2 | Gram, from Zed | 136 | 1,032 | 681,687 | 1,121 | none (no `.git`) |
| pifracta | Gram, from Zed | 137 | 1,157 | 813,093 | 1,050 | 2 |
| sabha | Gram (planned) | 0 | 0 | 0 | 0 | 0 |

Fracoder's README says "Zed -> Wu -> Here." The tree agrees. It carries the split platform crates that recent Zed introduced (`gpui_macos`, `gpui_linux`, `gpui_windows`, `gpui_web`, `gpui_wgpu`, `gpui_platform`, `gpui_apple`), and it keeps Zed's `call_hierarchy`, `etw_tracing`, `ztracing` and benchmark crates. The toolchain is pinned to Rust 1.97.1.

Fracoder2's README says "Built from Fracoder, which is a fork of ZED." The crate list says otherwise. It has no `gpui_macos` or `gpui_linux`; GPUI sits in one crate with the platform code inside it. It has `vim`, `vim_mode_setting`, `which_key`, `repl`, `journal`, `git_graph`, `miniprofiler_ui`, `migrator`, `nc`, `recent_files`, `crashes` and `docs`, none of which Fracoder has, and it has a `docs/` folder that includes `configuring-gram.md`, `helix.md` and a `mission.md`. The Rust toolchain is 1.99.1, which is the version the sabha specification attributes to Gram. Thirty-three Rust files mention Gram by name, and the crate `fracoder` contains `gram.rs` and `gram-main.rs`. This is a Gram fork wearing Fracoder's name.

[Amrit: the fracoder2 README says it was built from Fracoder, and the crates say Gram. I believe the crate list, since it matches the Gram toolchain and carries Gram's file names, but only you know which tree you started from. If the README is the stale part, one line fixes it, and it matters for licence notices because Gram and Wu have different histories.]

Pifracta is the plainest case, and its README says what it is: "The project is a clone of Orbit desktop workbench. It wraps inside it a Gram Editor surface." It has a crate called `gram`, and 291 of its Rust files mention the word. It also admits an awkwardness with unusual directness: "This usage of Gram directly offends its very manifesto and reason for being. I apologise for this, but an ultra lean ZED fork was exactly what this product needed." Gram's stated mission is to be an editor without the agent; pifracta is a pi-agent workbench built on it. The apology is at least on the page.

The two lineages differ in more than names. The Wu line splits GPUI into platform crates and keeps its benchmark and tracing infrastructure. The Gram line keeps Vim mode, a REPL and a which-key popup, features Wu cut. The fork you choose decides which of Zed's decisions you inherit, because each fork has already made a different set of subtractions.

## What the first week removes

Fracoder's git history records its subtraction in unusually clean steps, because the author numbered them. Commit `aeb348e` is "P0.1: import wu-main". Commit `a958267` is "P1: remove the agent layer and AI surface". Then `f539b52` rebrands (P2), `033852d` adds the fractal layout crate (P3), and `191fae2` removes the docks so that panels become views (P4).

The second step is the instructive one. P1 touched 159 files, added 216 lines and deleted 51,859. Almost all of that weight sat in two crates. `agent_harness` accounted for 26,323 deleted lines and `agent_chat` for 20,453; `dictation` took 1,912 and `mermaid_render` 783, with the rest in settings and glue. Four crates left the workspace and the count fell from 168 to 165.

That is 4.4% of the imported 1.17 million lines. One week of work, a clear product decision, and the codebase is 4.4% smaller. Wu's README says it strips the collaboration and AI features, yet the imported tree still held `agent_chat` and `agent_harness`, and P1 removed them. By the end of the sequence (12 commits over six days) the crate list differs from the import in sixteen names: ten gone, six added.

| Gone since import | Why |
|---|---|
| `agent_chat`, `agent_harness`, `dictation`, `mermaid_render` | P1, the AI surface |
| `auto_update`, `auto_update_helper`, `auto_update_ui` | No update server of its own |
| `wu`, `wu_actions`, `wu_env_vars` | Renamed to `fracoder`, `fracoder_actions`, `fracoder_env_vars` |

| Added since import | Role |
|---|---|
| `fractal` | The layout model: 7,535 lines |
| `integrations` | Hook point for an agent layer |
| `pi_agent` | The pi chat panel |
| `fracoder`, `fracoder_actions`, `fracoder_env_vars` | The renamed app crates |

Set against the whole tree, the new idea is 7,535 lines of 1,012,041. Fracoder's reason for existing, the zoomable layout in which every view is a pane, occupies 0.74% of its code. The rest is Zed doing what Zed does. A diff from import to head reads 674 files changed, 39,139 insertions and 69,139 deletions: a net deletion of 30,000 lines in the first six days.

I find that ratio the single most useful fact about forking an editor of this kind. A fork is a purchase of about a million lines of tested software, with a small amount of original work laid on top. The original work is what the project is about, and it is under 1% of the artefact.

## What cannot be cut

Some subtractions are cheap and some do not happen, because the crates that matter depend on the crates that look removable. The sizes show where the weight sits.

| Crate | Fracoder | Fracoder2 | Pifracta |
|---|---|---|---|
| `editor` | 159,587 | 102,899 | 102,891 |
| `project` | 100,528 | 63,202 | 63,164 |
| `gpui` | 88,024 | 81,775 | 81,773 |
| `workspace` | 50,507 | 29,416 | 27,670 |
| `git_ui` | 42,560 | (absent from top 8) | (absent from top 8) |
| `vim` | none | 29,308 | 29,308 |
| `debugger_ui` | 25,207 | 22,631 | 22,631 |

Four crates hold more than half the weight in every fork: `editor`, `project`, `gpui` and `workspace`. Those are the crates a lean editor exists to keep. Fracoder's `editor` is 55% larger than the same crate in the Gram forks, which says that the Wu line and the Gram line have diverged by tens of thousands of lines inside a single crate, and the two cannot be merged by copying files.

Three kinds of cargo come along whether the product wants them or not.

The first is platform reach. Fracoder is a macOS app today, with a `.dmg` build script and a bundle script, and its workspace still carries `gpui_windows`, `gpui_linux`, `gpui_web`, `windows_resources`, `etw_tracing` and `explorer_command_injector`. Those crates compile only on their own platforms, so a Mac developer pays for them in reading and in maintenance of the lockfile, not in build time. They are also the surest candidates for a second round of pruning, and the question of whether to prune them is a product question: removing them closes the door on a Linux build.

The second is the debugger. All three forks keep `dap`, `dap_adapters`, `debugger_ui` and `debugger_tools`, between 22,000 and 25,000 lines of UI alone. Fracoder's own README lists the debugger among the views in its panel layout, so it is a feature there, kept deliberately.

The third is the extension machinery: `extension`, `extension_host`, `extension_api`, `extension_cli`, `extensions_ui`. Language support arrives through extensions, and so does theme loading, so cutting it removes the editor's ability to learn a new language without a rebuild.

## What a fork cannot remove: the name

One class of leftover shows how thorough a rebrand has to be. Searching case-insensitively for "zed" in Rust sources finds it in 479 files of Fracoder, 274 files of fracoder2 and 339 of pifracta. Many of those are the word inside other words (`serialized`, `normalized`), so the raw count overstates. The narrower search for `zed.dev` finds 149 strings in Fracoder and 81 in each Gram fork, URLs and docs links that would send a user to the parent project's service.

Pifracta's workspace manifest shows the same persistence in the packaging. Its `[workspace.package]` still reads `version = "3.3.0"`, description "A code editor for humanoid apes and grumpy toads", homepage `https://gram-editor.com`, and documentation at `https://gram-editor.com/docs`. All of that is Gram's, copied into a project that is on version 0.2.12 of its own releases.

The same file holds a more serious mismatch. The manifest declares `license = "GPL-3.0-or-later"` and `license-file = "LICENSE"`, and the file named LICENSE is the text of the Apache License 2.0 with "2026 Amritanshu Pandey" in the copyright line. The `editor`, `workspace` and `project` crates carry their own `LICENSE-GPL` files and the README is silent. A GPL-derived work distributed under an Apache-2.0 root licence is a contradiction that a recipient of the `.dmg` would be entitled to raise. Pifracta's own `dist/` folder holds exactly such a recipient-facing artefact, a 57,576,949-byte `.dmg` and a 53,357,108-byte tarball for version 0.2.12.

[Amrit: pifracta's root LICENSE is Apache-2.0 text while the workspace declares GPL-3.0-or-later and the forked crates carry LICENSE-GPL. I did not change anything. Which one do you intend? Fracoder's README handles this correctly ("GPL-3.0-or-later, with Apache-2.0 components where marked", with both licence files at the root), and pifracta could copy that arrangement.]

## The dependency tail

A permanent fork is a permanent customer of other people's forks. Zed itself depends on forks of third-party crates under its own GitHub organisation, pinned by commit, and every fork of Zed inherits those pins.

| Project | Git-sourced lockfile entries | Distinct repositories | Of which `zed-industries` |
|---|---|---|---|
| fracoder | 57 | 26 | 20 |
| fracoder2 | 53 | 26 | 10 |
| pifracta | 58 | 28 | 9 |

Fracoder, closest to current Zed, depends on twenty repositories that another company controls: forks of `alacritty`, `async-tar`, `async-pipe-rs` and others, each pinned to a commit. Nothing is wrong today. The cost appears the day one of those repositories is deleted, renamed or force-pushed, and the build breaks for a reason unrelated to anything the fork changed. The Gram forks carry fewer pins under that organisation (ten and nine), and move at least `cosmic-text` to a Codeberg organisation, which changes the dependency from a company to a small community project.

Fracoder2 shows what happens when that move is done halfway. Its manifest points `cosmic-text` at `https://codeberg.org/FracoderEditor/cosmic-text`, an organisation name that matches the project's rebrand. Pifracta, which is the sibling project, points the same crate at `https://codeberg.org/GramEditor/cosmic-text` at the same revision. It looks like a global find-and-replace of "Gram" with "Fracoder" reached a URL. I could not confirm whether the FracoderEditor organisation exists, because the sandbox's proxy refuses Codeberg, so this stays a suspicion with evidence in the lockfile rather than a verified break.

The lockfile points the same way. Fracoder2's `Cargo.lock` holds four entries whose source is `git+file:///Users/amrit/.cargo/git/db/...`: `cosmic-text`, `mermaid-rs-renderer`, `notify` and `notify-types`. A lockfile resolved against a local clone of the cargo git cache contains a path that exists on one machine. On any other machine, or on a clean CI runner, `cargo build --locked` cannot satisfy those entries. The fork builds for its author, and it will not build for anyone else until the lockfile is regenerated against real remotes. Fracoder and pifracta have no `file:///` entries.

The toolchain adds one more coupling. Fracoder is pinned to Rust 1.97.1, fracoder2 to 1.99.1, and pifracta has no `rust-toolchain.toml` at all while declaring `rust-version = "1.95"` in the manifest. Three forks of one family on three toolchain statements means three separate answers to the question of what compiles.

## The cost that has no number yet

The honest answer to "what does a permanent fork cost" is that I could only measure the inventory, not the running cost. The measurable parts are: how much code arrives (about a million lines in one commit), how much leaves in the first week (4.4%), how much of the final tree is original work (under 1% in Fracoder), and how much of the supply chain someone else controls (twenty repositories in the closest fork). The running cost is the price of following upstream, and none of the four projects has paid it yet.

Fracoder imported Wu on 13 October and the history holds no merge from upstream since. Fracoder2 has no history. Pifracta has two commits. All three are one release away from the first real question, which is whether to take Zed's next change. Each upstream change that touches `editor`, `project` or `workspace` will collide with the local rewrite of the workspace in Fracoder (P4 removed docks entirely) and the Pi chat panels in the others. The more the fork has rearranged the core, the less of upstream it can absorb. A lean fork that never merges is a snapshot, and a snapshot of an editor that updates weekly is a decision to maintain the whole tree alone from the day of the import.

I will not put a figure on the cost, because the history to derive it from does not exist. What I can say is where to expect it. The crates whose size diverged most between lineages (`editor`, 159k against 103k) are the ones where a merge is hardest. The crates added by the fork (`fractal`, `pi_agent`, `integrations`) are small enough to port to a new base in days. A strategy follows from this: keep the fork's own code in leaf crates that depend on the stable core, and touch the shared crates as rarely as possible. Fracoder's design already points this way, since `fractal` is a separate crate, but P4's removal of docks reached into `workspace`, and that edit is the one a rebase will find.

## The fifth fork

Sabha's specification makes the decision explicit. Decision D1 reads: "Gram is the platform; Rtam is the look." The editor stack "is far larger than any UI shell and is bound to Gram's in-tree GPUI. Rtam uses a different GPUI line (`egoist/zed`, branch `waku-webview`); two GPUI versions cannot share one binary. Therefore: fork Gram, keep its GPUI, and re-implement Rtam's layout and components on Gram's `ui` crate and `workspace` docks."

The reasoning rests on exactly the numbers above. The part of the product that is large, the editor, is welded to one GPUI revision, so the choice of GPUI revision becomes the choice of product. The design inherited from the other project gets ported by hand. The licence follows from the fork: the spec states "the app is a Gram fork, so it is GPL-3.0", and keeps the sidecar under MIT except for Apache-licensed files with their headers.

The plan carries three guardrails worth borrowing in the other forks. It lists what stays compiled and hidden (remote development, collaboration, the debugger UI) so that cutting those is a later and separate decision. It keeps its own configuration in `~/.config/sabha/` and never in Gram's directories, so a user can run Sabha beside Gram without the two sharing state. And it hides Gram's status bar by design decision rather than by deleting it. Each choice preserves the option to merge upstream later, at the price of carrying code that does nothing.

## Which fork for which product

The four projects show three honest positions, and each suits a different product.

A shell around the editor fits a product whose value sits in the agent and the editor is a window onto its work. Pifracta is that, with a 137,334-line workbench in `pifracta-pi` beside the Gram crates, and Sabha plans the same. It can afford to keep the editor stack nearly untouched, because the novelty lives elsewhere.

A new layout fits a product whose value sits in the arrangement of the editor itself. Fracoder is that, and it pays for the position by editing `workspace` deeply. Its upstream is the hardest to follow, and it knows it, with a roughly 7,500-line crate doing the new work and a long log in `docs/modular-panes-architecture/` recording each decision.

A frozen snapshot fits a product that wants a specific day of Zed forever. Nothing in these four trees claims that position, though Fracoder2 and pifracta drift toward it by default.

## What to take from it

A fork of Zed buys about a million lines of working editor for the price of one afternoon's import, and the first week's subtraction removes 4% of it. The rest stays: the four crates that carry the editor, the platform layers, the debugger, the extension host, and a lockfile of other people's repositories. The original work in Fracoder is 7,535 lines, under 1% of the tree, and the project's cost over time will depend on whether those lines can keep sitting beside a core that someone else is still changing. Three pieces of housekeeping from these trees apply to any fork: regenerate the lockfile against real remotes before the first outside contributor arrives (fracoder2 has four local `file:///` sources), make the licence file match the licence the manifest declares (pifracta declares GPL and ships Apache text), and write down which upstream you follow, with the date of the last merge, in the README that names the parent.

[Amrit: should I turn these three housekeeping items into a short fix list per project? The lockfile regeneration and the licence file are small edits, and I left them untouched because they affect what you publish.]
