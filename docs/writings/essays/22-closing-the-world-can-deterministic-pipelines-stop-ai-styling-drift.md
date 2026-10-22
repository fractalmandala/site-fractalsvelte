---
title: "Closing the world: can deterministic pipelines stop AI styling drift?"
dek: "Four generations of one idea sit in this monorepo: a closed vocabulary, declarative recipes, an AST linter and an eleven-gate verifier. I ran them against twelve corrupted recipes and twenty-three hand-built drift cases. The input side held every time. The output side caught thirteen of twenty-three, and the repositories show why some of the effort went quiet."
kind: Assessment
projects: negentropy, negentropy-ui, ui-automation-playbook, fractalstyler (lint and registry)
status: negentropy-ui built from the working tree and its suite run (37 checks pass, then the suite crashes on missing docs); 12 recipe and role mutations run through gen and check; a 25-file drift corpus run through three linters. The corpus is written by me to imitate typical model drift, and no real agent output was captured. No agent was run inside any of these pipelines.
date: 2026-10-21
---

# Closing the world: can deterministic pipelines stop AI styling drift?

A language model asked for a button writes forty characters of utility classes, a hex colour it saw once in training, and a padding of thirteen pixels because thirteen looked right. Each piece is harmless alone. A hundred components later the theme has a hundred private opinions, dark mode breaks in the places nobody tested, and a design system exists only as a document describing what the code stopped doing.

The answer this monorepo keeps returning to is old in spirit. The word yantra comes from the root yantr, which Panini glosses as restraining, curbing, checking. A yantra is an instrument of restraint. The pipelines surveyed here are yantras in that exact sense: they give the model no freedom to be wrong, because they remove the vocabulary in which wrongness could be written.

The thesis, in the words of the playbook that opens the series: "LLMs hallucinate CSS but excel at discrete classification - so make the code emitter a pure deterministic compiler, restrict the agent to multiple-choice role assignment against a closed vocabulary, and make zero-bloat a gate, not a promise."

This essay tests that sentence. It reads four generations of the idea, runs what runs, builds an adversarial corpus for the rest, and then asks why the lineage looks the way it does on disk.

## Four generations, one thesis

The oldest is the playbook folder, `ui-automation-playbook`, first committed on 17 September. It keeps two experiments. `uiautomation` wraps a real third-party headless library, bits-ui 2.19.2, in a compiler: an extractor reads each component's anatomy, a role taxonomy of full CSS declarations with `states` and `when` overlays supplies the styling, and an eleven-gate verifier checks the result. `affedo` takes the thesis into a product, a 38-component Svelte 5 library with a linter called `cui-lint` that coaches the model with a three-part diagnostic of what it found, why that breaks the system, and what to write instead.

The second is `negentropy-ui`, a TypeScript rewrite of the compiler and gates as a package: 22 commits on 4 October, targets for Svelte, React, Vue and plain CSS, adapters that import Tailwind and StyleX tokens, an MCP server that exposes the gates to agents, and generated JSON Schemas for editors. The third is `negentropy`, committed on 9 October, which pairs the generator with a 544-line Svelte AST linter written against `fractalstyler`, the class registry. The fourth is the linter inside `fractalstyler` itself: a 221-line command line and a lib folder, checking Svelte files against a registry of 504 documented class rows.

The pieces divide the problem the same way. The compiler owns every raw value. The vocabulary lists the properties, keywords and state selectors that may exist. The model authors a recipe, a fifteen-line JSON file that assigns role names to the parts of a component. The linter polices everything the model might write outside the recipe. So there are two boundaries, and they deserve separate tests: the input boundary, where the model's choices enter the compiler, and the output boundary, where the model's files meet the repository.

## The input boundary: twelve of twelve

I built `negentropy-ui` from the working tree. A clean `npm install` followed by `tsc` fails with `TS2307: Cannot find module '@vue/compiler-sfc'`, because the Vue target imports an optional peer whose types the compile step needs and the dev dependencies do not list. After installing that package the build passes, `gen` writes eleven files from the example preset, and `check` reports no errors.

Then I corrupted the preset. Each mutation changes one thing a careless or confused model might change, in a copy of the example recipes, roles and token adapter, and runs `gen` followed by `check`.

| Mutation | Result |
|---|---|
| Recipe names a role that does not exist | `gen` refuses: role missing from roles.json |
| A role uses a token that does not exist (`space-99`) | `gen` refuses: neither a token nor a vocabulary keyword |
| A role sets a raw hex colour | `gen` refuses, same message |
| A role sets a property outside the vocabulary (`backdrop-filter`) | `gen` refuses: property missing from vocabulary.json |
| A role adds `!important` to a value | `gen` refuses |
| A role uses an unlisted keyword (`cursor: grab`) | `gen` refuses |
| A role uses a number outside the keyword list (`opacity: 0.9`) | `gen` refuses |
| A role names an animation not in the vocabulary | `gen` refuses |
| A recipe declares an axis the project does not define | `gen` refuses |
| A role sets a raw `13px` | `gen` refuses |
| A role adds a state selector outside the list (`&:visited`) | `gen` refuses |
| A token is deleted from the adapter that three roles use | `gen` refuses, three errors, nothing written |

Twelve for twelve, each refusal names the rule and the file, and each writes nothing. That last property matters more than the first. A compiler that refuses before writing leaves the repository in the last known-good state, so a model that retries cannot accumulate half-applied output.

Three more mutations reach the gates that sit behind the compiler. An axis variant that sets `opacity` while the disabled state also sets it passes `gen` and trips the cascade gate with a precise warning: an untracked tie at specificity 1:0 between the variant and the disabled state, with the winner named. A hand edit appended to a generated Sass file trips the determinism gate with the line that differs. Deleting a part from a recipe trips the coverage gate, which says the anatomy part has no role assignment.

That last one also shows a cost. One deleted line in one recipe produced about two dozen error lines, because the missing file cascaded through the determinism and Sass gates. The first line names the cause. The remaining twenty-odd are noise an agent must read past, and an agent that reads past the wrong line fixes the wrong thing. The diagnostic format is the product here, and it deserves the same discipline the vocabulary got.

The input boundary holds. The reason is structural. The model never types a CSS value. It selects from names that already exist, and an unknown name has nowhere to go.

## The output boundary: thirteen of twenty-three

Closed authoring protects only what passes through the recipe. A model working in a real project also writes Svelte files, stylesheets and scripts that never touch a recipe. For that surface the monorepo relies on linters, so I tested them.

The corpus has 25 files. Twenty-three are drift cases of the kind models produce: a hallucinated class, a near-typo of a real class, a hex colour in an inline style, a scoped style block, a Tailwind arbitrary value, a class built in a template literal, a ternary class, a `class:` directive with an invented name, a colour assigned from JavaScript, SVG paint attributes, pixel sizes in HTML attributes, rem values, colour functions, named colours, `!important`, a `z-index` of 9999. Two are controls with registered classes and tokens. I ran the three linters that exist: the `negentropy-ui` Agent Guard, the `fractalstyler` consumer linter, and the older `negentropy` AST linter.

| Drift case | negentropy-ui | fractalstyler | negentropy |
|---|---|---|---|
| Hallucinated class `btn-primary-xl` | miss | caught | caught |
| Near-typo `gap-xss` | miss | caught | miss |
| Inline `style` with hex | caught | caught | caught |
| `style:color` directive with hex | miss | miss | caught |
| Scoped `<style>` block | caught | caught | caught |
| Tailwind arbitrary `bg-[#ff00aa]` | miss | caught | caught |
| Class in a template literal | miss | miss | miss |
| Class in a ternary | miss | miss | miss |
| `class:shadow-fancy` directive | miss | caught | caught |
| `el.style.color` set from script | miss | miss | miss |
| SVG `fill="#ff0000"` attribute | miss | miss | miss |
| `width="317"` attribute | miss | miss | miss |
| Inline style in rem and em | caught (as inline style) | caught | caught |
| Invented `var(--brand-blue)` | caught | caught | caught |
| `!important` | miss | miss | miss |
| `rgb()`, `hsl()`, `oklch()` | miss | miss | miss |
| Named colours (`red`, `rebeccapurple`) | miss | miss | miss |
| `calc(100% - 13px)` | caught | caught | caught |
| `z-index: 9999` | miss | miss | miss |
| `font-size: 17px` | caught | caught | caught |
| Raw hex in a stylesheet | caught | caught | caught |
| `padding: 1.3rem` | miss | miss | miss |
| Token-clean scoped `<style>` | caught (as scoped) | caught | caught |

Counting a case as caught when a rule fires on the intended violation, `negentropy-ui` catches 8 of the 23, `fractalstyler` 12, `negentropy` 12, and the union of all three 13. Ten cases pass every linter.

The ten fall into three groups, and the groups tell more than the count does.

The first is colour and size written in any form except hex and pixels. All three linters scan for `#` followed by hex digits and for integers followed by `px`, because those were the drifts of the first generation of assistants. A colour function, a named colour, a rem or em value and a pixel-free attribute slide past. The px budget has an odd side effect: a model that has been told no thirteen-pixel paddings and writes `0.8rem` gets a pass. A rule written for one drift can invite its neighbour.

The second is anything that builds a class at run time. The registry-backed linters read `class="..."` as a string and skip fragments with braces. A class in a template literal or a ternary is exactly where a model hides an invented name, since it is the only way to select a class dynamically, and the check sees none of it.

The third is places the linters were never pointed at: script blocks, SVG attributes, HTML size attributes. They are masked or ignored by design, so a colour assigned from `onMount` is invisible.

Two further behaviours deserve a note. `negentropy` ships a hard-coded list of accepted class stems including `gap-`, `pad-`, `p-`, `w-` and `h-`, so `gap-xss` passes while `fractalstyler`, which enumerates the real classes, flags it. And `negentropy-ui` has no class check at all. That is a design decision, not an oversight: in its model the agent writes recipes and the emitter writes class names, so the class vocabulary is closed upstream. The consequence is that its linter guards only the files outside that path, and for those it is the weakest of the three.

[Amrit: the corpus is mine. I wrote 25 files to look like model drift, with no capture of real agent output. A fair rate needs a trial: give the same component brief to an agent under three regimes (free, linter-only, recipe-only), keep every attempt, and count what each regime lets through. The playbook lists that step as the last un-automated stage in its backlog, so no such trial exists in the repo today. Do you want me to design it?]

## What the lineage says about itself

The brief asks why some of these efforts went stale. The working trees answer without being asked.

`negentropy-ui` has a rule it calls the Reality Rule: a feature is real only if its documentation is real, and the test suite enumerates the CLI commands, the gates, the MCP tools and the schemas and fails the build when any of them lacks a reference section. I ran the suite. Thirty-seven checks pass across eight suites, and then the run ends in a stack trace: `ENOENT: no such file or directory, open 'docs/CLI.md'`. The reason is in `git status`. Eighteen files under `docs/` are deleted in the working tree, among them the architecture, CLI, contracts, editor, gates and targets documents and the whole worklog, while the committed history still holds them. The README still links to several of them. The rule did what it was written to do. It refused to let a package without documentation count as verified.

`negentropy` is mid-rename. Its `package.json` names `bin/fsui-lint.mjs` for both binaries and for the `lint` script. The committed file was `bin/cui-lint.mjs`. The file on disk is `bin/fs-lint.mjs`. Running the path in the manifest ends in `Cannot find module`. The same working tree has all 38 recipes deleted and 38 untracked beside them, and the token folder in the same state. Four names for one linter, `cui-lint`, `fsui-lint`, `fs-lint` and `negentropy`, within about three weeks.

The playbook README says the original `fractaldev/uiautomation` and `affedo` folders "are now redundant and can be deleted". Inside the package, `affedo` (123 MB) and `uiautomation` (55 MB), both counting their dependency folders, sit beside the 5.2 MB `engine` folder that supposedly replaced them, and the `canonical/` folder the README lists as part of the write-up, holding the gate catalogue and the lint-rule catalogue, is deleted in the working tree.

The `fractalstyler` linter has one dependency worth knowing. Its registry file lists classes and no tokens. The token set comes from compiling the package's stylesheets, with a fallback to its tokens file. On my first run, staged without the stylesheets, it read zero tokens and reported every `var()` as unmapped. With the stylesheets beside it, it read 133. A linter whose verdict changes with the layout of the folder it sits in will drift the day someone moves the folder.

Reading the four together, the staleness has a pattern, and neglect explains none of it. Each generation re-derived the same pipeline under a better name and a firmer rule, and the earlier generation was left standing instead of being retired. The playbook describes the union of its two halves as the strongest system, and the next two generations each built a different union. A closed vocabulary needs one owner. When there are four copies, the vocabulary opens again at the seams, which is the failure the whole programme exists to prevent.

## Where the idea is strong and where it is thin

The input boundary is the best piece of engineering in the set. Twelve of twelve refusals, each naming its rule, each leaving the repository untouched. The cascade gate, which turns specificity ties into named warnings with the winner stated, and the determinism gate, which refuses hand-edited generated files, close failure modes that live in the relationship between declarations, which a linter that reads one declaration at a time has little to say about.

The playbook's account of what a real library taught the extractor is the other strong piece. The first assumption of the design was that a template walk would find each component's states. Against bits-ui it returned an anatomy with zero states and no error, because the state attributes are built in JavaScript modules. The seven corrections that followed, from reading the state module to forwarding snippet props, are the kind of finding only a real dependency produces. The meta-lesson it records, that a template-only reader returns a confident empty answer and "I could not resolve this" must be an explicit unknown, applies to every linter in this essay, including the ones that miss a ternary class and say nothing.

The thin part is the output boundary, and the thinness is in the vocabulary of the linter and not in its engine. Hex and px were the drift of one era. Extending the rule set to colour functions, named colours, relative units, `!important`, z-index and the unsafe corners of scripts and SVG is a matter of adding patterns to an engine that already reports in the three-part format. The dynamic class is harder, and honest accounting says some of it cannot be closed by a linter. A class chosen at run time needs either a type that lists the allowed names or a runtime guard.

## What to take from it

Closing the world works where the world has one door. When the model's only way to affect the output is a recipe of names, a compiler that refuses unknown names stops drift at the source, and twelve of twelve corrupted recipes proves it for the cases tried. Where the model has a second door, a Svelte file in the consumer's repository, the linters stop thirteen of twenty-three drift cases, and the ten that pass share three shapes: colour and size in forms other than hex and px, classes built at run time, and everything inside scripts and attributes.

Three decisions follow. Retire all but one linter and give it the union of what the three catch, because a vocabulary with four owners opens at the seams. Extend the rule set to the ten misses, starting with relative units and colour functions, which are plain patterns. And run the trial the repo has never run: give an agent a real brief under each regime and count. Until that number exists, the claim that these pipelines stop drift rests on mutations written by people who know where the walls are.

[Amrit: the deleted `docs/` folder in negentropy-ui decides whether its suite can pass. If the deletion is deliberate, the Reality Rule test needs its list updated. If it was an accident, `git restore docs` brings back all eighteen files. Which is it?]
