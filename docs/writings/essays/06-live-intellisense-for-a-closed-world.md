---
title: "Two ways to autocomplete a closed-world stylesheet: a shipped registry and a live scan"
dek: "Two VS Code extensions answer the same question, which class names exist, in opposite ways. Running both against Fractalstyler shows what each one sees, what neither sees, and what to build next."
kind: Guide
projects: styles-intellisense, fractalstyler-vscode (completion.ts, registry.ts, sync-registry.mts), fractalstyler (registry.json)
status: styles-intellisense - v0.4.0, README still describes 0.3.0; fractalstyler-vscode - v0.4.0, bundled registry stale against fractalstyler 1.3.0
date: 2026-10-21
---

# Two ways to autocomplete a closed-world stylesheet: a shipped registry and a live scan

`styles-intellisense` ships a command-line dry run of its scanner. Pointed at the Fractalstyler styles folder it prints one line per file and then a total:

```
  154  _02_dimensions.sass
   54  _03_typography.sass
   ...
 FAIL  _04_layouts.sass  - Indenting at the beginning of the document is illegal.
...
390 classes, 133 tokens in 382ms
```

Fractalstyler's `registry.json`, the closed-world contract from the first guide, has 504 rows. Where did 114 go? One file even fails to compile. The gap is the subject of this guide, because the two extensions in the ecosystem that offer autocomplete for this stylesheet each solve one half of the problem and each leave the other half open. The numbers below come from running the extensions' own code on the monorepo's styles, with small scripts of mine that call their functions directly. I did not run either extension inside VS Code, so claims about the editor's behaviour come from reading the provider code.

## Two designs

**A shipped registry.** `fractalstyler-vscode` is a Sass editor in a side panel (the previous guide covers the panel) that also contributes completions and hovers for class names in markup. Its source of truth is `registry.json`. A script, `scripts/sync-registry.mts`, copies the package's registry into the extension's `media/` folder, and `ClassRegistry.load` prefers a `registry.json` found by walking up from the project's styles folder over the bundled copy. Every row carries a `class` selector, a `kind`, a `layer`, the declaring `file`, a `property`, a `description` and an `example`, so the hover can say what a class does and where it lives without compiling anything.

**A live scan.** `styles-intellisense` carries no class list at all. Its README says so directly: "There is no pre-generated class list inside the extension". On startup, and 300 ms after any change in an indexed folder, it walks the folder for `.sass`, `.scss` and `.css` files, compiles each one standalone with the bundled Dart Sass (partials first, so a class is credited to the partial that owns it), tokenises the CSS output into rules and records every class selector and every `--custom-property`. Hovers show the compiled rules themselves, up to three of them. The same VSIX serves any project whose styles it can compile, which is its reason to exist.

The tradeoff is the usual one between a curated artifact and a derived one. The registry is correct only as far as someone remembered to regenerate it. The scan is always current and knows nothing the compiled CSS does not say.

## What each one sees

The registry is shaped around selectors. Its rows read `.gap-xs`, `.row.xcenter`, `.card[data-variant="primary"]`, `a.btn`, `.app-shell.open .sidebar-left`. Only some of those are things you type inside `class="..."`. `registry.ts` handles that with a function worth quoting, `tokenFor`:

```ts
if (/\s/.test(selector)) return null;        // descendant chains
if (selector.includes('[')) return null;     // attribute variants
if (selector.includes(':')) return null;     // pseudo-classes
const classes = selector.split('.').slice(1);
if (classes.length === 0) return null;       // bare element
return classes[classes.length - 1];          // trailing segment
```

I ported that function into a script and ran it over the 504 rows. It keeps 409 rows, which collapse into 387 unique completion tokens, and drops 95: 89 attribute variants, 4 compounds, 1 bare element and 1 modifier. A row's token is its last class segment, so `.row.xcenter` offers `xcenter`.

The scanner takes a looser route. Its class pattern is `/\.(-?[_a-zA-Z][\w-]*)/g`, applied to each rule's selector, so every dotted segment becomes a class of its own. It sees `.box.xcenter` as two classes, `box` and `xcenter`, and it sees `a.btn[data-variant=iconbox]` as `btn`. It cannot see a `data-variant` value at all, because the pattern ignores attributes. Over the Fractalstyler styles, the scan produces 390 distinct names, of which 31 are not registry classes on their own.

| What I measured | Count |
| --- | --- |
| Registry rows (`registry.json`, fractalstyler 1.3.0) | 504 |
| Distinct names found by the live scan | 390 |
| Scan names with no standalone registry entry | 31 |
| Unique tokens `tokenFor` produces | 387 (from 409 rows) |
| Rows `tokenFor` drops | 95, of which 89 attribute variants |
| Registry rows with a `[data-...]` selector | 89 |
| Tokens whose hover has no usable description (`tokenFor` set) | 132 |

Seen from the registry's side, 144 rows have no scan counterpart under their own name: 89 attribute variants, 48 modifiers, 4 compounds and 3 plain classes. By file, 83 of the 144 sit in `_07_interactions.sass`, 47 in `_04_containers.sass`, 9 in `_06_shells.sass`, 3 in `_09_own.sass` and 2 in `_03_typography.sass`. The scanner's misses concentrate where components carry variants, so they track the structure of the system, and a better regular expression alone would not recover them. The scanner would need to keep the whole selector, with its attribute and its parent, as the registry does.

The 31 scan-only names are the modifier halves of compound rules: `xcenter`, `ytop`, `null`, `open`, `icon`, `vertical`, `solo`, `fitted`, `clamped`, `narrow-half`. All of them are valid class names when written next to the right parent. None of them means anything alone, and `null` sitting in a completion list beside `card` and `gap-xs` is noise. The registry's trailing-segment rule has the same weakness for modifiers, though its detail line shows the full selector (`.row.xcenter`), which gives the reader a clue the scan's list lacks.

## How each decides you are in a class attribute

Both extensions have to answer a cheaper question first: is the cursor somewhere a class name belongs? They answer it with regular expressions over the text before the cursor, and the two sets of expressions differ in ways that show up as behaviour.

The registry extension is strict. `insideClassAttribute` tests five patterns covering `class=`, `className=`, `:class=`, `class:` and a `className={\`row |` template literal, and its hover provider repeats the check with `inClassAttributeAt`, so a word is documented only when it sits inside a class attribute value that has not yet been closed. Completion triggers on a quote, a space or a tab, filters by prefix (`typed` must be the start of the name), and sorts a class already present in the attribute to the bottom with a note that it is a duplicate. That last detail is useful for a system with 500 names, where repeating `pad-md` in one attribute is an easy mistake.

The scanner is looser. For markup it matches `class`, `className` or `classList` followed by a quote, or the Svelte `class:` directive. For stylesheet languages it offers every class after a `.`. It returns the full list and leaves filtering to VS Code's fuzzy matcher, so typing `gap` finds `rgap-md` and `cgap-xs` as well as `gap-md`. Its hover provider has no context check: it documents any word under the cursor that matches an indexed class name or token, in every enabled language. Hover over the word `card` in a paragraph of HTML, or `button` in a JavaScript comment, and the Fractalstyler documentation appears. That is a small annoyance in prose and a real one in a big file, and the registry extension's `inClassAttributeAt` test is the fix to copy.

## What neither sees

The 89 attribute variants are the Fractalstyler idea from the first guide, expressed as rows. They span four axes: `data-variant` with eight values (`primary`, `secondary`, `soft`, `outline`, `ghost`, `link`, `destructive`, `iconbox`), `data-shape` with four (`modern`, `curved`, `round`, `square`), `data-pad` with five (`sm`, `md`, `bs`, `lg`, `xl`) and `data-size` with four (`sm`, `md`, `bs`, `lg`). They attach to six base selectors: `.card`, `.input`, `.select`, `button`, `a.btn` and `.accordion-item`.

Neither extension completes them. `completion.ts` documents the omission in a comment next to its test cases: `data-variant="primary"` is listed as a place that should return nothing. `registry.ts` gives the reason: "Attribute variants are set by the presets, not typed." That reason holds wherever a preset sets the attribute for you. In plain markup, the attribute is written by hand, and these are the values a person most needs help remembering. The closed world is the point of the system, and a closed world with no autocomplete for its most frequent axis leaves the typo-catching to the linter after the fact.

The registry already holds what a completion provider needs. Each variant row has a `parent` (`.card`), and its selector contains the attribute and value. A provider that triggers inside a tag, after `data-`, and offers the axis names, then the values for the base element it can infer from the nearby `class`, would need no new data. The example field on those rows is the weak spot: `<div class="card">...</div>` omits the attribute it describes, so hovers would need the generator to emit `data-variant="primary"` in the example.

## Freshness: where the registry model fails

A registry copy goes stale, and `sync-registry.mts` knows it. Its header says: "Without it the extension completes against whatever class list shipped with the last release, which is how completions quietly go stale." The `--check` mode exists so a stale copy fails the build.

In the monorepo layout the check cannot run. The script resolves its source as `../registry.json` relative to the extension folder. That was the right path when the extension sat inside the Fractalstyler package. In `vsix-and-zed-ext/` the same path points at `vsix-and-zed-ext/registry.json`, which does not exist, and running the check prints:

```
x .../vsix-and-zed-ext/registry.json not found - run `pnpm registry` in fractalstyler first.
```

`package.json` wires the same script into `vscode:prepublish`, so packaging from here fails on that line.

The bundled copy has already drifted. Comparing `media/registry.json` (file dated 16 October, 503 rows) with the package's `registry.json` (file dated 17 October, 504 rows): the extension still contains `.fsx-accordion`, `.fsx-accordion-item`, `.fsx-accordion-content` and `.fsx-accordion-panel`, which the package renamed to `.accordion`, `.accordion-item`, `.accordion-content` and `.accordion-panel`, and it lacks `.prose-left`. Rows present in both are identical. A user who installs this build is offered `fsx-accordion` and nothing else for accordions, and the class does not exist in Fractalstyler 1.3.0.

The scanner cannot go stale in that way, since it compiles whatever is on disk. It has its own failure. The file that failed in the dry run, `_04_layouts.sass`, is 2 bytes, both spaces, and `index.sass` does not `@use` it. It looks like a leftover: `index.sass` uses `_04_containers` and `_05_layouts` and never mentions `_04_layouts`. The extension handles the failure as designed: the file is skipped, logged in the scan log, and the rest of the registry builds. Deleting the stub clears the noise.

Compilation also happens inside the extension host. `buildRegistry` calls `sass.compile` synchronously for every file. The dry run took 382 ms on this machine for 16 files; the extension repeats that on activation (`onStartupFinished`) and 300 ms after each change in an indexed folder. For this stylesheet that is tolerable, and a larger design system would feel it while typing.

Three small things in the scanner's own documentation have drifted. The README's quickstart points to `dist/styles-intellisense-0.3.0.vsix` "from this repo", and the `dist/` folder is empty. The package version is 0.4.0. The README says Fractalstyler has "414" registry rows, and the current file has 504.

## Using each

For a Fractalstyler project, the registry route gives the better hover. It carries the descriptions, the layer and the file. Run `pnpm registry` in `packages/fractalstyler`, then `npm run sync:registry` in the extension, after fixing the source path in the script to point at the package. Check the copy with `npm run check:registry`.

For any other Sass, SCSS or CSS folder, use `styles-intellisense`. It looks for `src/lib/styles`, then `node_modules/@fractaldesign/fractalstyler/dist/styles`, then `src/styles`, then `styles`, takes the first that exists, and shows the class count in the status bar. **Styles IntelliSense: Pick Styles Folder(s)** overrides detection, and **Show Scan Log** lists the files it compiled and the files it skipped. Hover descriptions come from a `docs/REGISTRY.api.md` it finds within four levels above the source folder; without one, hovers show compiled CSS.

The two extensions register completion providers for overlapping languages (HTML, Svelte, Vue, Astro, JSX and TSX). I read both providers and did not test the pair together, so I expect an installed pair to offer duplicate entries inside `class="..."`. Install one per project.

## Reproducing the numbers

Both measurements take a few lines against the extensions' own libraries. From the monorepo root, with Node 22:

```js
const { buildRegistry } = require('./vsix-and-zed-ext/styles-intellisense/lib/scan.js');
const reg = buildRegistry(['./packages/fractalstyler/src/lib/styles']);
const rows = require('./packages/fractalstyler/registry.json');

const scanned = new Set(reg.classes.keys());
const missing = rows.filter((r) => !scanned.has(r.class.replace(/^\./, '')));
console.log(reg.classes.size, 'classes,', reg.tokens.size, 'tokens;',
  missing.length, 'registry rows with no scan counterpart');
```

The second half, `tokenFor` over the same rows, is the function quoted above pasted into a script. If a later change to the styles moves either number, the same two scripts show by how much. A check of that kind, run in CI next to `check:registry`, would also catch the stale copy before it ships: compare the set of tokens `tokenFor` yields from the bundled file with the set from the package's file, and fail on any difference.

Between the two extensions, the working rule I would follow is simple. A project that owns a curated registry should use the registry route and keep its sync check passing. A project with a plain Sass folder and no registry should use the scan, and accept that compound and variant selectors arrive as fragments.

## The limitation you will hit first

You type `<button data-variant="` and nothing appears. The lists of classes work, the hovers work, and the axis that defines what a Fractalstyler component looks like gets no help. The fix is small and sits in the registry extension, because it already holds the 89 rows: add a `data-` attribute provider that offers the four axes, then each axis's values, and update the registry generator so the `example` for a variant row shows the attribute.

A second improvement follows from the scan's design. It could emit rows in the registry's shape (`class`, `kind`, `parent`) by looking at compound and attribute selectors before it splits them into segments. Its **Export Registry JSON** command already writes a registry-like file, but with one flat class entry per name. A scan that kept the `parent` relation would make the 31 modifier fragments completable in context and give any Sass folder the same variant completions the registry route could offer.

Two of the registry's generated descriptions also carry a small defect worth fixing at the source: the compound row for `.app-shell.open .sidebar-left` says "(app-shellopen sidebar-left)", with the dot dropped and the two class names fused. That text reaches the hover.

The line to take from this: the registry route knows more and goes stale, the scan route is current and knows less, and a good next version keeps the scan's freshness and adopts the registry's row shape.

## Credits

The extensions run on the VS Code completion and hover APIs and on Dart Sass. `styles-intellisense` credits a provenance technique to `fractalthemer/scripts/build-registry.mjs`, a script I did not find in this monorepo.
