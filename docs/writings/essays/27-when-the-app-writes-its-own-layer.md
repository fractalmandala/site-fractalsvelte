---
title: "When the app writes its own layer: failure modes of a styling system"
dek: "A consuming app's own stylesheet reached 1,689 lines in five days, was cut to 1,151 in one commit, and grew back to 1,375. Around it sit a staging file and a pasted-in studio sheet. The numbers say where a class registry loses to a blank rule, and what a checker can and cannot hold."
kind: Essay
projects: fractalstyler, fracta-era1 (styles layers 08, 09, 10), negentropy
status: fractalstyler is published (v1.4.0 in the index). Negentropy is listed as current in packages/index-packages.json and as stale in the root AGENTS.md, so I treat its status as uncertain, and I read only its README. fracta-era1 sits under fractalmandala/folding and has no entry in packages/index-packages.json, so its status is uncertain. Line counts, selector counts and git history were measured by script on the device. I could not run the app's class checker, because its sass dependency is not installed in my environment, so its 64% figure is quoted and unreproduced.
date: 2026-10-21
---

# When the app writes its own layer: failure modes of a styling system

The first comment in `_08_own.sass` is a promise. It sits under a title line naming the file as Fracta's own layer on top of the fractalstyler2 contract, and it says what the file may hold and what it may never do:

```sass
// Everything here is either (a) a token retune, (b) a shell the contract does
// not ship, or (c) a component class the app's markup already references.
// Nothing here may hardcode a visual value where a contract token exists.
```

The file is 1,375 lines long. It defines 140 custom properties, 152 distinct class names and 102 lines with a pixel value in them. It is one of three stylesheets the app layers on top of the contract, and the three together come to 3,170 lines. I counted all of this by script, and the rest of this essay is about what the counts mean for anyone who ships a styling system and hopes the people consuming it will mostly compose.

A styling system is a contract about what the consumer may write. Every contract has a clause for the thing it did not foresee, and that clause is where the system is judged, because the clause is where the consumer goes on a Tuesday afternoon with a rail to build.

## What the brief assumed and what the files hold

The brief for this piece described an `_08_own.sass` that hits 1,800 lines and a BEM layer. Neither holds in the files. The file peaks at 1,689 lines, at commit `60cf072` on 4 September 2026, and stands at 1,375 now. No selector in any of the three layers uses a `__` element or a `--` modifier; the names are flat and hyphenated, `app-shell`, `card-grid`, `main-section`. I take the brief's figure as a rounding of the peak and its naming as a shorthand for "authored class names that the contract does not own", and I describe what is there. [Amrit: if the 1,800 comes from another branch or another app, give me the path and I will rerun the count.]

The history is short. The repository has 17 commits between 30 August and 8 September 2026, and the three layers arrived in that order:

| Layer | First commit | Lines now | Distinct class names | `var(--` uses | Hex literals | Names also in the fractalstyler registry |
| --- | --- | --- | --- | --- | --- | --- |
| `_08_own.sass` | 30 Aug | 1,375 | 152 | 329 | 83, of which 79 define tokens | 7 |
| `_09_canonical_candidates.sass` | 6 Sep | 718 | 96 | 155 | 2 | 35 |
| `_10_studio.sass` | 8 Sep | 1,077 | 97 | 289 | 15, of which 1 defines a token | 0 |

Two caveats on the last column. I took names from the `name` and `class` keys of `packages/fractalstyler/registry.json`, which gave 480 names against the 481 the documentation states, and that registry is fractalstyler 1.4.0, while the app pins `fractalstyler2` at `^0.8.0`. An overlap therefore means a shared name with a newer registry, and I did not diff the declarations. All counts in the table are measured. What they mean is judgement, and the sections below label which is which.

## Failure one: the retune that became a theme

Clause (a) of the header allows a token retune, and it is the widest door in the file. Of the 140 custom properties `_08_own.sass` defines, 79 carry a hex value, and they are palette entries:

```sass
--green1: #14591D
--green2: #4DA167
--fullhue1: #296D00
--fullhue7: #D90010
```

By the letter of the rule this is clean. A token is a contract value, and the app is replacing the value. Measured, only four hex literals in the file sit outside a token definition. Judgement: the contract held its shape while the app swapped its content. I did not check each of the 140 against the contract's token list, so I cannot say how many retune a name the contract owns and how many invent one. `--app-handle` reads like the second kind. A retune clause with no ceiling lets an app write an entire second design system and file every line of it under "retune".

## Failure two: the component that arrives with its rule

Clauses (b) and (c) cover shells the contract does not ship and classes the markup already references. The second one describes an order of work. The markup came first, the class name sat in it, and the stylesheet was asked to catch up.

The history shows the order. Commit `60cf072`, on 4 September, added `Rail.svelte` at 183 lines and grew `_08_own.sass` by 163 lines in the same commit. That is observed, from the diff stat, and a single commit proves nothing about habit. It does show how cheap the step is: a component and its own rule land together, in one file.

The root `AGENTS.md` of the app tells agents to "study and constantly refer to the registry" and to avoid "hardcoded visual values where a contract token exists". Seven names in the file coincide with registry entries (`app-header`, `app-main`, `app-shell`, `bdr`, `bg-surface`, `card`, `main-section`), and 145 do not. Judgement: composing from 481 classes is a search problem, and writing a rule is a typing problem, so the file grows wherever search costs more than typing. An agent told to read the registry first pays the search cost, and the file suggests it still sometimes writes the rule. [Amrit: your own account of the first rule you wrote instead of composing from the registry would belong here, since you know which gap it was.]

## Failure three: the silent dead class

CSS does not complain about a selector that matches nothing and it does not complain about a class that nothing defines. The browser drops the class and renders the structure bare. The app's checker, `scripts/check-classes.mjs`, opens with the sentence that records what that cost:

```js
// The Observatory reached 64% dead classes because nothing ever checked.
// ...
// the only way to keep the fractalstyler2 contract honest is to assert
// against the compiled output.
```

I did not reproduce the 64%. The script imports `sass`, and my environment lacks it, so the figure stands as the app's own report of itself. The mechanism is not in doubt: markup references a name, no stylesheet defines it, and nothing fails. The script came in on 4 September, five days after the stylesheet it polices began, and it works by compiling the entry sass and comparing the defined names against every static `class="..."` in `src`. It carries a four-entry allow list for classes that exist for JavaScript or for a library (`raw-source`, `md-content`, `katex`, `hljs`), under a comment that calls the list "the only legitimate way past the check".

The checker then made the opposite mistake in public. The next commit to touch it, `7dde456` on 5 September, added this comment to the script:

```js
// ... class="rail rail-{side}" ... still carry static tokens, and those were
// invisible here until a cleanup pass deleted .rail as "unreferenced".
```

A cleanup pass had used the checker's picture of the world to delete a live class, because the checker could not see tokens next to an interpolation. The same commit cut `_08_own.sass` from 1,689 lines to 1,151, with 1,368 lines removed and 830 added. Three days later the file stood at 1,375, which is 224 lines of regrowth. Judgement, from the history: a checker that gates additions needs to be exactly as strict when it gates deletions, because the cost of a false "unused" is higher than the cost of a false "undefined". One is a visible bug, and the other is a missing rail.

The checker still has a boundary it states itself: "Only the interpolated parts are genuinely unverifiable." A class built from an expression stays outside the check, and in a Svelte 5 codebase full of `class={...}` that boundary is not small. [Amrit: if you have a count of dynamic class expressions in the app, add it here. I did not take one.]

## Failure four: the staging file with no exit

Between the contract and the app sits a third file, `_09_canonical_candidates.sass`, 718 lines and 96 class names. I know its purpose from the checker, which says in a comment that the file "stages changes headed into fractalstyler2, so a class there is a proposal, not app CSS", and that it "must never be pruned for being unreferenced by this app".

The idea is sound and every system that wants to be extended needs it: a place where an app's local solutions wait to be promoted upstream. Two measured facts qualify it. Thirty-five of its 96 names also appear in the newer registry, which may mean that part of the queue was accepted upstream and never removed from the app. Judgement, and untested, since I compared against a different version from the one pinned. And the checker has to be taught to leave the file alone, which means the file's survival is a special case in tooling and not a property of the system. A staging area with a safeguard against deletion and no procedure for emptying it fills at the rate the app writes and drains at the rate someone remembers.

## Failure five: the sheet that came from elsewhere

The third layer, `_10_studio.sass`, arrived on 8 September at 1,077 lines. Its second block begins with two comment lines:

```sass
// CSS Generators Suite Stylesheet
// Format: Indented SASS (single tab, no braces, no semicolons)
```

The second line restates the format rule from `AGENTS.md`, and I read it as the residue of a generation prompt, which is a judgement from the shape of the file and not a fact about its origin. What is measured is the character of its values. The file defines 2 custom properties and uses 289 `var(--` references, so most of it does speak the contract. It also holds 14 hex literals outside token definitions, 12 `rgba(` calls and 129 lines with a pixel value:

```sass
background: #0f172a
border: 2px solid #334155
```

Those two values match what I know as the slate palette from Tailwind, and the rest of that cluster reads as a dark theme written from scratch. Judgement again. The first clause of the rule, "Do not introduce foreign custom properties or hardcoded visual values where a contract token exists", would flag them. Fourteen literals in 1,077 lines is a small leak by count. It matters because it clusters in one place, and because an agent writing a studio panel tends to take its colours from whatever palette it saw most often in training. That is the sameness the series keeps naming, and it comes from the habit of the writer, not from the system the writer was given.

## What the gap says

Set the five failures next to each other and one pattern shows. Each is a place where the contract gave a consumer a door, and the door was wider than the contract's authors meant. The retune clause had no ceiling. The "markup already references it" clause turned the stylesheet into a follower. The checker had a blind spot that cost a class. The staging file had an entrance and no exit. The pasted sheet had no gate at all, because the gate in this repo is a human reading the diff.

The gap between a system's intent and its ergonomics is therefore measurable, which is the part I find useful. It lives in the ratio of registry classes used to rules written, and in the dates on which the rules appear. Neither the ratio nor the dates need an opinion about anyone's discipline. In a system of 481 classes with a documented composition model, the first test is whether a developer who knows the system still writes a blank rule at the moment of need. In this app, 1,375 lines of `_08_own.sass` say they did, repeatedly, and the app's own `AGENTS.md` already carries a rule written against exactly this.

The pull towards the blank rule is stronger with agents in the loop, because an agent has no tolerance for a search that comes back empty. It will write the rule. The question for the system is whether the rule gets caught between the keystroke and the commit.

Negentropy is the author's attempt at an answer on that point, though the two project lists disagree on whether it is current or stale. Its README is plain about what it is: "a deterministic, closed-world UI engine and AST linting pipeline for Svelte 5 and `@fractaldesign/fractalstyler`", built on a closed vocabulary of semantic utilities and a linter, `fsui-lint`, that emits verified Svelte 5 and gates invalid styles. I read the README and did not run the linter, so I can only say what it proposes. Read against this app, it moves the question that `check-classes.mjs` asks five days late to the moment of writing, and it moves the dead class from a post-hoc count into a refusal. Judgement: that is the correct place for the check, and the app's own history is the argument for it.

## What a builder should take from it

Three requests of a styling system fall out of the numbers, and none of them needs a better philosophy.

Put a ceiling on the retune clause, or at least a report on it. Report how many custom properties an app defines against how many the contract owns, so that "retune" can be seen turning into "theme".

Ship the checker with the system. The app wrote its own five days in, and patched it the next day because the first version could not see a class next to a brace. The checker is the cheapest way to turn a contract from advice into a build failure, and it needs to be strict in both directions.

Give the staging file an exit. A candidates layer needs a status for each candidate and a procedure for removal when upstream accepts it, otherwise it becomes a second app stylesheet with a better name.

The file that carries the promise is still 1,375 lines long, and the promise is still the first thing in it: nothing here may hardcode a visual value where a contract token exists. The count of lines under it is what the contract has, in practice, instead of a rule.

## References

- `fractalmandala/folding/fracta-era1/src/lib/styles/_08_own.sass`, `_09_canonical_candidates.sass`, `_10_studio.sass`, `index.sass`
- `fractalmandala/folding/fracta-era1/scripts/check-classes.mjs` and the git history of all four files (17 commits, 30 August to 8 September 2026)
- `fractalmandala/folding/fracta-era1/AGENTS.md`, styling rules
- `fractaldesign/packages/fractalstyler/registry.json` (v1.4.0) and `packages/index-packages.json`
- `fractaldesign/packages/negentropy/README.md`
