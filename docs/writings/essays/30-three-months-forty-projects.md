---
title: "Three months, forty projects: notes on building in parallel with agents"
dek: "The root index lists 38 projects, close to half the folders under it appear in no list, and a third of the listed ones are marked stale. One project, fracta-era1, ran five agent lanes under an integrator and left a ledger. Read together, they show what parallel agents make cheap and what they leave to a single reviewer."
kind: Essay
projects: root AGENTS.md, packages/index-packages.json, kinetics, spanda, presetui, negentropy, websvelter, fracta-era1 (docs/work-items.md, project-log.md)
status: Kinetics, spanda, presetui, negentropy and websvelter are stale in the root AGENTS.md. Negentropy is current in the package index, so its status is uncertain. Fracta-era1 sits under fractalmandala/folding and is in neither list. Counts come from scripts run over the lists, the folders and the git histories I could reach. No session transcripts were read for this piece, so nothing here measures how many agents ran at once.
date: 2026-10-21
---

# Three months, forty projects: notes on building in parallel with agents

The line under the work-items table in `fracta-era1` is a sentence in place of a row: "No waiting item is represented by a placeholder in a delivered interface." It follows sixteen rows, each with an owner, a status and a dependency, and it reads like a rule that someone had to write down because the opposite had happened. I take it as the cleanest line in this body of work on what parallel agents cost. They make the first version of anything cheap. They do nothing to the price of keeping the state of forty first versions straight.

The brief for this piece gave the scale as three months and forty projects. I went to count. The answer is close enough to forty to use the number, and the counting turned up more than the number does.

## What the count says

The root `AGENTS.md` lists 38 projects: 9 apps, 25 packages, 2 under projectguppy and 2 modules. The four project folders hold 49 directories between them, counting apps, packages, modules and mcp. Twenty-one of those directories, nine apps, three packages and nine modules, appear in no list at all.

The dates are shorter than the brief. The earliest dated artefact I found is the first entry in the `fracta-era1` project log, 29 August 2026, which is 53 days before today, a little under eight weeks. The style note for the series says the work was built between August and October, three calendar months by the name of the month and eight weeks by the files. The git histories add little. The monorepo holds 20 repositories within its first four levels, with 134 commits between 17 September and 21 October, and several of them have one or two commits, which reads as a record of when history was captured and says little about when the work happened. Dates here are weak evidence, and I treat the pace as an estimate.

"Forty projects" also counts things that are not original work. The style note names six that are inherited or ported: Fracoder and Fracoder2 from Zed, pifracta from Orbit with a Gram surface, Rtam and PandaCode as other people's projects studied or adapted, and Sveltearc UI as a port of Arc UI. All six are present as folders by name. I do not know the count of the rest that began from a fork. [Amrit: say which of the 38 started as a fork, a port or an adaptation, since the folder names do not carry it.]

The statuses are the part I trust most, because the vocabulary is fixed: `current`, `published`, `stale` or `uncertain`. Of the 36 listed projects that carry one, 13 are stale, 11 are published, 11 are current and one is uncertain. Stale is 36 percent. In three months the stack has produced thirteen projects it has already set down.

## Bursts

The commit histories have a texture that the dates alone hide. Three of the repositories record their whole history in a single day or close to it: `negentropy-ui` holds 22 commits, all on 4 October; `rtam` holds 19, all on 19 October; and `palimpsest` holds 12, all on 16 October. `svelte-arcui` runs to 17 commits over five days, from 30 September to 4 October. A person typing commits by hand does not leave a history shaped like that. A build run does, and so does an import, and I cannot tell which each of these is. Rtam is, by the style note, someone else's project that was studied or adapted, so its burst may be a port.

What the shape does show is that the unit of work in this stack is the run and not the day. A run starts a project, produces a few dozen commits and ends. `negentropy-ui` is the sharpest case, because its entire recorded history is one day and the root `AGENTS.md` lists it as stale. It went from first commit to stale label without an intermediate state, and I found nothing in the folder that says why. Projects that live in runs are cheap to start and have no natural moment at which anyone decides to keep them, which is the condition under which a list of statuses falls behind.

## What agents made cheap, and what they left

Two lists record status, and they do not agree. `packages/index-packages.json` has 24 packages and the root `AGENTS.md` has 25, and of the 23 that appear in both, five carry different statuses: `gpui-svelte` is current in one and published in the other, `themepacks` is current and then published, `grokbotmade` is current and then stale, and `negentropy` and `negentropy-ui` are stale in `AGENTS.md` and current in the index (`AGENTS.md` named first throughout). In the other direction, 11 of the 34 entries under apps and packages are not at their listed path in the folder I could reach. Some moved to a sibling such as `mcp/` or `apps/`, one is `trellis-svelte`, for which I found no directory under that name, and some live elsewhere.

Each of these is a small fact held in two places. Creating a project takes an agent a few minutes, and the entry in the list takes a human a few seconds, so nothing about the first step forces the second. Over three months the second step is the one that gets skipped. The pattern recurs across this series: the registry in fractalstyler stays accurate because it is generated, and the project lists drift because they are written. The agent era makes the first kind of record nearly free and leaves the second kind where it was.

Forty is therefore a count of directories. The count of projects that someone could explain on demand is lower, and nothing in the repository measures it.

## The stale five

The brief names five stale projects, and reading them one by one shows what stale means here. Several of them are well filled.

Kinetics is a gallery of 153 spring-physics micro-interactions, each with a live demo, a parameter readout and copy-paste CSS and Svelte 5. Its README points to kinetics.colorion.co, and I did not establish whether that site is the author's own or the source the gallery was adapted from. Spanda carries a better name than a README. Spanda is the first pulse of motion in stillness, and a motion library carrying it promises movement that rises from rest and returns to it. Its README is still the template `sv create` writes: "Everything you need to build a Svelte library". Both are listed as motion components, and both are stale, so two projects with one job have been set down together.

Presetui is a zero-dependency light and dark mode toggle for Svelte 5, with View Transitions and cross-tab sync. It is a finished idea with a real feature list, listed as stale. Websvelter's README is one line, "sveltekit live component design online", over command stubs marked `TODO`. Negentropy's README is the most developed of the five, a four-layer description of a closed-world UI engine with an AST linter, and its repository has two commits.

My judgement, held loosely, is that stale here frequently marks consolidation. Websvelter's job, designing a SvelteKit page live, reappears in svelte-surface, which is current and whose README promises "one shared design→code surface for SvelteKit pages and components". Negentropy's job, in the root README's words "reducing agentic drift in styling from fractalstyler", now has a surviving counterpart inside fractalstyler itself, which ships a linter and an MCP server that validates markup against the closed-world contract. Presetui's job sits beside the presets runtime that fractalstyler carries. Three of the five have a plausible successor. For kinetics and spanda I found none, only each other. The evidence is the README sentences and the folder contents, so I call it a reading and not a finding.

If the reading is right, parallel agent work is generating something like evolution at the project level: many starts, a few survivors, and the useful ideas moving into the survivor. That is a sound process. It becomes expensive when the starts are not labelled as starts, and the labels are what the two lists disagree about.

## What parallel looks like when it is controlled

The width above is the cheap side. The depth is `fracta-era1`, a single app that ran in parallel on purpose, and its records are the best account of the practice I could find.

Its `AGENTS.md` has a section called Agent Orchestration with three rules. Parallel implementation agents use isolated Git worktrees and one bounded ownership area each, with no overlapping file ownership. The integrating agent reviews every diff, runs the repository-wide gates and alone decides integration order. Subagents may not weaken specifications, add placeholders or silently defer acceptance criteria. The work-items table then assigns sixteen items to five lanes: Integrator, Service, Observatory, Wiki and Steward. The project log holds 29 dated entries across eleven days, from 29 August to 8 September, each with its verification evidence and its open dependencies.

Two readings of the table are available, and one of them is measured. The measured one: eight of the lanes' eleven rows say complete, integrated or implemented, while the integrator's own rows say in progress or pending acceptance in four of five cases, among them the Fractapad Knowledge port, the cross-source parity suite and full desktop acceptance in a single window. The reading that goes with it is judgement, and a familiar one. Lanes finish their bounded pieces because boundedness is what makes a lane finishable, and the integration work that spans lanes accumulates in the one seat that has no boundary.

The git history of the same project shows the other side of the discipline. Eleven of its 17 commits carry descriptive messages ("Steward CLI: probes, report merger, daily-log builder, launchd templates"), nine of them from the lane work on the last day. Six carry messages like "more", "orhes", "letsdo", "comta" and "oh lots of changes". The last of those touched more than twenty files, among them a 7,600-line session log that it deleted and the checker patch described in the essay on styling failure modes. I read the pattern as follows: lane commits record what they did because a lane's commit is its deliverable, and an integrator's commit goes in as a checkpoint between other things. Observed, not measured. The rule says the integrating agent reviews every diff, and the history is where a reader would look for the evidence that it did. The evidence is in the project log and not in the commit messages, so a reviewer of the repository has to know to look there.

##### Lanes finish because they are bounded, and integration piles up in the one seat that is not.

The same episode connects to the earlier piece on the dead-class checker. A cleanup pass deleted a live `.rail` class because the tool that scoped the cleanup could not see an interpolated attribute, I cannot show which lane made that deletion, or whether stylesheet and markup belonged to different lanes at the time. If they did, the shape fits: bounded ownership of files keeps agents from overwriting each other, and it leaves open what happens when one lane's idea of unused meets another lane's idea of used. Only a check that runs across the whole repository can answer that, and it is the integrator's check.

## Notes for the next forty

Five practical points come out of the numbers, and none of them needs a new tool.

Generate the index. The two lists that disagree about five packages should be one file, produced from the folders and from a status line at the top of each README, the way the registry is produced from the stylesheet. A person can still choose the status. The list should not be a second place to type it.

Date the status. `stale` carries the most information of the four values and says nothing about when it became true or what replaced the project. A date and a successor, `stale since <date>, successor: fractalstyler lint`, would turn 13 labels into a record of consolidation.

Treat the integrator as the unit of capacity. Most lane rows closed while the integrator's stayed open, so the number of projects the stack can carry is set by how many integrations one person or one agent can review, and has little to do with how many agents can write code. Width scales until it reaches that seat.

Write the commit message for the reader who audits the rule. If the rule is that the integrating agent reviews every diff, the commit that integrates is the place the review shows. The opaque messages are few, six of 17, and they sit on exactly the commits where a future reader most needs to know what went in.

Carry the ledger across projects. The conventions that make `fracta-era1` legible are written down in its `AGENTS.md`: every document under `docs/` is linked from `docs/index.md` and starts with YAML frontmatter, progress goes in the project log with its verification evidence, durable decisions go in `decisions.md`, and ownership goes in `work-items.md`. Nothing in them is specific to that app. A stub of the same four files in each of the 38 would cost an agent minutes to write, and it would give a reader the same questions answered in the same place.

The scale of the work and the speed of it are real, and the files show them. What the files also show is that a project count rises with the number of agents and a maintained project count rises with the number of reviewers. At forty, the gap between the two is the finding. [Amrit: how many agent sessions ran concurrently at the peak, and what the work cost in tokens or money, are not recorded in any file I read, and they would let a reader size the width properly.]

## References

- Root `AGENTS.md` and `packages/index-packages.json`, compared by script
- `packages/kinetics`, `packages/spanda`, `packages/presetui`, `packages/negentropy` and `apps/websvelter`: READMEs and folder contents
- `apps/svelte-surface/README.md`, `packages/fractalstyler` (lint, mcp, skills)
- `fractalmandala/folding/fracta-era1`: `AGENTS.md`, `docs/work-items.md`, `docs/project-log.md` and the git history
- `Fractaldesign Series Voice and Style Note.md` for the list of forked and ported projects
