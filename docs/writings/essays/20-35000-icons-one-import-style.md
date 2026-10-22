---
title: "35,000 icons, one import style: consolidating icon families without bloat"
dek: "A library that wraps 34 upstream icon families has to keep three promises: you pay only for what you import, the names stay predictable, and every icon traces to a pinned source. Measured against fractalicons - bundle cost per icon, name collisions, licence mix, and an animation census - plus the morphing the repo's description promises and its code does not contain."
kind: Review
projects: fractalicons (@fractaldesign/icons, @fractaldesign/icons-animated)
status: icons 0.1.0 - 34 families, 35,400 built icons, generator tests run (36 of 36 pass); bundle-cost measurements on four family modules in a sandbox with esbuild 0.28.2; the Svelte build, the docs apps and the end-to-end suites not run. The animation census (ANIMATED-MAP.md) was read and cross-checked, not re-run.
date: 2026-10-21
---

# 35,000 icons, one import style: consolidating icon families without bloat

An icon library that bundles other people's icon libraries makes a promise that sounds small and is hard to keep. The promise is that a page which shows three icons ships three icons. Everything else about the project, the prefixes, the generator, the pinned sources and the animation layer, exists to make that sentence true while the catalogue behind it grows to the size of a small dictionary.

fractalicons keeps one repository for two packages. `@fractaldesign/icons` holds static icons: 34 families, which its README sums up as "over 35,000 icons, tree-shakeable, short-prefix imports". `@fractaldesign/icons-animated` holds animated cuts of five of those families. This essay checks the promise with measurements, looks at what the naming scheme does at scale, audits the provenance record, reads the animation census, and ends on the one feature in the brief that the code does not contain.

## What is in the box

The pinned source manifest, `sources.json`, lists every family with its upstream project, licence, pinned version and the number of icons the repo carries. Its sums, taken from the file, give 35,401 icons in 34 families. The built modules contain 35,400 exports, a difference of one that I trace below.

| Licence | Families | Icons |
|---|---|---|
| MIT | 26 | 24,703 |
| CC0-1.0 (Simple Icons) | 1 | 3,095 |
| CC-BY-4.0 (CoreUI, Font Awesome Regular and Solid) | 3 | 2,836 |
| Apache-2.0 (Remix, Remix Fill) | 2 | 2,736 |
| ISC (Lucide) | 1 | 1,743 |
| MPL-2.0 (Circum) | 1 | 288 |

The biggest families are Tabler (5,130), Simple Icons (3,095), Font Awesome Solid (2,001), and the Lucide, Phosphor and Remix lines at 1,400 to 1,750 each. The smallest, Ant Design Icons, has 150.

The mix of licences is the first thing a consolidator inherits. Twenty-six MIT families are the easy case. Three families under CC-BY-4.0 need attribution, one under MPL-2.0 keeps its files under that licence, and Simple Icons are public-domain drawings of trademarked brands, a point the package's own notice makes ("use them to refer to a brand, not to suggest endorsement"). The package ships a `NOTICE.md` of 35 lines that carries the attributions. As far as I can tell, the notice travels with the package and not with an application's bundle, so an app that ships a Font Awesome glyph needs its own place to credit it.

## One module per family

The version history records the decision that shapes everything after it. Version 0.3.0 was "Breaking: Single-module-per-family architecture (99.9% file reduction, from ~55,000 files to 59)". Before that, each icon was a file. Afterwards, each family is one JavaScript module of plain data objects, one `export const` per icon.

The built package today is 74 files in `dist`. I measured the 34 family modules.

| | Raw | Gzip |
|---|---|---|
| All 34 modules together | 28.5 MB | 6.25 MB |
| Median bytes per icon (raw) | 751 | |
| Smallest per icon | 421 (Boxicons Solid) | |
| Largest per icon | 1,694 (Simple Icons) | |

Compressing the `dist` folder and the notice into one archive, my estimate of the published tarball is about 6.7 MB for 75 files. The estimate is mine; I did not run the package's pack step, because its prepack script cleans and rebuilds the folder it publishes from.

Each icon is an object with four fields: `name`, `set`, `viewBox` and `body`, the inner markup of the SVG with colours normalised to `currentColor`. Every icon is exported twice, once under its short prefixed name (`luActivity`) and once under a full-name alias (`lucideActivity`), which is why the 35,400 icons yield 70,800 export names.

## The promise, measured

The README claims "named imports shake down to just the icons you reference (~0.3 KB per icon in your bundle)". I tested that on four family modules with esbuild: pick 1, 10, 100 and 1,000 icons at random from a family, bundle with minification, and record the size. These numbers cover the icon data only; the `Icon` component adds a fixed cost that I did not measure.

| Family | 1 icon | 10 icons | 100 icons | 1,000 icons | Marginal cost per icon (10 to 100) |
|---|---|---|---|---|---|
| Feather | 282 B | 3.3 KB | 32 KB | | 322 B (47 gzip) |
| Lucide | 306 B | 3.8 KB | 36 KB | 367 KB | 360 B (60 gzip) |
| Tabler | 500 B | 4.2 KB | 39 KB | 403 KB | 391 B (74 gzip) |
| Simple Icons | 585 B | 24 KB | 165 KB | 1.73 MB | 1,566 B (651 gzip) |

For the stroke families the README is right to within a hundred bytes: a marginal icon costs 320 to 390 bytes raw, 47 to 74 gzipped. Simple Icons breaks the figure by a factor of five, because a brand logo needs far more path data than a 24-pixel outline glyph, and the same pattern shows in the whole-module sizes where Simple Icons averages 1,694 bytes per icon against 421 to 505 for Boxicons, Feather, Lucide and Tabler. The claim holds for the families most people reach for, and an app that imports a hundred brand logos should expect about 165 KB.

The tree shaking itself works. A single named import from the 2.6 MB Tabler module produces a bundle of 500 bytes. That is the benefit of a data-only module: an exported object literal has no side effects for the bundler to preserve, and the package declares `"sideEffects": false`.

The way tree shaking fails is just as clear. I bundled the same module with a lookup by a name that is only known at run time, `all[name]` on a namespace import, the pattern behind an icon picker or a CMS field that stores an icon name.

| Family | Namespace lookup, raw | Namespace lookup, gzip |
|---|---|---|
| Feather | 104 KB | 15 KB |
| Lucide | 714 KB | 107 KB |
| Tabler | 2.28 MB | 310 KB |
| Simple Icons | 5.11 MB | 2.03 MB |

A bundler must keep every export when it cannot know which one will be read, so a dynamic lookup costs the whole family. A picker over Tabler adds 2.28 MB. The fix belongs in application code: load the family with a dynamic `import()` on first use, so that the cost lands in a separate chunk behind the picker and not in the main bundle. The README's quick start shows only the static form, and a sentence in the advanced docs about dynamic lookup would save a user a surprise.

## One import style: what the prefixes buy

The import style is the library's signature: `import { luActivity } from '@fractaldesign/icons/lucide'`, a two-letter prefix on every name, one subpath per family. The prefixes run from two letters to three: `lu` Lucide, `ph` Phosphor, `tb` Tabler, `re` Remix, with a trailing `f` for the filled sibling (`phf`, `tbf`, `ref`, `hef`) and `bxs`, `fbs` for the solid ones.

Across all 34 modules I collected every export name and looked for collisions. There are 70,800 distinct names and none collides: the prefixes are unique, so a file can import from five families and never rename anything. The leading lowercase run of the names yields 68 distinct prefixes, one prefix and one alias stem per family, and no prefix is shared by two families.

Two edges are worth knowing. First, 56 names have a digit right after the prefix (`cu3d`, `cu4k`, `fas0`), which breaks the rule that the prefix is followed by a capital letter, so the boundary between prefix and name is no longer visible to the eye or to a regular expression. Second, several prefixes mean something different here than in other libraries. As far as I know, Font Awesome's own packages use `fa` for the solid set (`faHeart`), and react-icons uses `Fa` for Font Awesome and `Ri` for Remix. In this library `fa` is Famicons, Font Awesome is `far` and `fas`, and Remix is `re`. Nothing breaks, but a reader who knows `faHeart` will assume the wrong family. The docs give the complete prefix table, which is the right mitigation.

The scheme earns its keep in one place above all: a developer who has chosen between Lucide and Phosphor, or wants Tabler Filled beside Tabler, changes a prefix and a path and nothing else. That is a design decision with a real payoff, and it costs the two-names-per-icon duplication that the bundler removes.

## Where the numbers come from

Consolidation is only as good as its record of what it consolidated. `sources.json` is that record: each family has an upstream name, a licence, a pinned release (an npm package and version, or a GitHub repository and tag), the directory inside it, an optional prefix to strip, and a `status` field saying how well the pin reproduces the previous release.

The statuses are candid. Twelve families are byte-identical to the previous vendor set and ten more are "exact". Five are new in this release. Four are "near": Lucide (the local set is a subset of upstream, which adds one icon), Remix at 97%, Remix Fill at 99%, and Simple Icons with two local names missing. Several of the largest families, Tabler and Phosphor among them, are recorded as "byte-identical on samples", meaning that a sample of their icons was compared and the whole set was not.

The generator that turns SVGs into modules is 327 lines with a 282-line test file. I ran it with Node's test runner: 36 tests in 8 suites, all passing. Duplicate export detection is one of the behaviours the changelog credits to those tests: it "errors and exits non-zero".

The record has three small cracks, each cheap to mend.

The manifest's counts disagree with the built modules for four families.

| Family | `sources.json` | Built module |
|---|---|---|
| Lucide | 1,743 | 1,744 (+1) |
| Remix | 1,444 | 1,437 (-7) |
| Remix Fill | 1,292 | 1,299 (+7) |
| Simple Icons | 3,095 | 3,093 (-2) |

The changelog explains each one. Lucide gained `phi`, 22 stray files were removed from Remix, and 15 line and 7 fill icons were added, and Simple Icons dropped `keycloak` and `syncthing` upstream. The manifest still carries the older counts, so its total is 35,401 where the modules hold 35,400. Next, the package's `description` field still reads "29 families, over 32,000 icons", while the README and the repo both say 34 and 35,000, so the npm listing undersells the package by five families. And the build depends on a patch to `@sveltejs/package` that adds retries to file removal and rewrites its directory walk, a patch that exists to survive filesystem races on macOS and will need to be carried across upstream releases.

## Animation on the Web Animations API

The animated package takes a different approach, which the README states in one line: "The animation is the browser's Web Animations API: no animation library." Each icon is a component, each takes one of 22 templates (`draw`, `cascade`, `pop`, `spin`, `jelly`, `orbit`, `assemble`, `trace`, `tada`, `flip` and so on), and the props are `template`, `variant`, `trigger`, `loop`, `speed`, `easing`, `size`, `label` and `color`. It covers five families (Phosphor in three variants, Remix, Flowbite, Heroicons, Ionicons), 4,232 icons in all, and the built folder is 35 MB, 13 MB of it Phosphor, because each icon is a separate component and not a data object.

The cost of animating at scale is the cost of the hypothesis that templates generalise, and the repo tests that with a census, `ANIMATED-MAP.md`, generated on 8 October by a tool in the repo. It reports 35,400 icons surveyed for structure (a real browser renders each and reads the resolved paint of every shape) and 8,976 template runs: 12 icons per family times 22 templates times 34 families. Its own caveats are plain: 12 icons per family is a sample and "the structure survey, which covers every icon, is the part to trust for percentages".

I did not re-run it. I cross-checked its summary against its own tables. It says 11 of the 34 families have an animated parallel, and the map's parallel column lists 11. It says the stroke-dependent templates (`draw`, `trace`, `march`, `native-draw`) work on 12 of 33 families, and the map's list of families where they work names those 12 plus Material Line Icons, which animates itself with embedded CSS. Other families are marked as having no effect or only partial effect for those four templates.

The census yields one finding that applies to any icon family: the names mislead. "regular" and "outline" families are often not stroked. Boxicons Regular, Circum, CoreUI and Ant Design Icons, among others, draw fills, so a template that animates the dash offset has nothing to draw on them. The library's answer is typed knowledge about each family: a per-family row of what works, what needs tuning and what does nothing, so a developer who picks a template for Remix does not discover at runtime that `draw` is invisible.

It also records what the first run found wrong. Before the fix, `glitch` was visible on none of the 33 families because its easing sat on the animation and not on each keyframe, and distances were fixed for a 256-unit grid, so on a 24-unit grid `assemble` threw shapes out to about 1.9 times the icon's own size and `wave` lifted them about 0.8 times. Shapes with their own transform or opacity ended misplaced, up to 39% of pixels off, in 22 icons of Famicons and in smaller numbers of icons from other families, until the templates wrapped them in a group. Those are the failures a hand-built animation library accumulates without a census, and the census is the strongest piece of engineering in the repo.

## Morphing, the missing feature

The root `package.json` describes the project as "Fractal icon packages for Svelte 5: static, animated and morphing." The brief for this essay lists shape-morphing among the features. I searched the repository, outside installed dependencies and the generated vendor folder, for the word. It appears once, in that description. No package, template or doc page implements morphing.

The absence is easy to understand once you look at the data, so I measured it. Interpolating one icon into another works directly only if the two paths have the same sequence of drawing commands. I parsed Lucide, Tabler and Feather and asked how many icons are a single path, and how many pairs of those share a command sequence.

| Family | Icons | Single-path icons | Distinct command signatures | Compatible pairs |
|---|---|---|---|---|
| Lucide | 1,744 | 83 (5%) | 75 | 0.38% |
| Tabler | 5,130 | 357 (7%) | 266 | 0.42% |
| Feather | 287 | 33 (11%) | 33 | 0.00% |

Most icons are several shapes (the median is three to four), only 5 to 11% are one path, and among those fewer than half a percent of pairs share a structure. Morphing between arbitrary icons therefore needs a resampling step, where each path is converted to a common number of points and the shapes of one icon are matched to the shapes of the other. That is a real feature with its own failure modes, and it would be a third package. As written, the word in the description promises something the repository does not hold.

[Amrit: the root description and the brief both say "morphing". If a morph layer is planned, the measurement above argues for resampling and a shape-matching step as the first design question. Otherwise the description should lose the word, since it is the only trace of it. Which do you want?]

[Amrit: should I fix the small record problems (four stale counts in `sources.json`, the 29-families description in `packages/icons/package.json`) and draft a README note on dynamic lookups? They are one-line changes, and I left them alone because the repo is yours and the next release will touch them anyway.]

## What to take from it

The promise holds where it matters. A named import from a 2.6 MB family module costs 500 bytes, a marginal icon costs 320 to 390 bytes in the stroke families, and no export name collides across 70,800 of them. It breaks in two places that the README does not mention: brand logos average five times that cost, and a name-based lookup pulls in a whole family, 2.28 MB for Tabler.

The weight of the project is in its record. A pinned manifest, 36 passing generator tests, a licence table that shows three CC-BY families and one MPL family, and a measured animation census make the consolidation traceable in a way that a copy of 35,000 files could never be. The record has small cracks, four stale counts and a stale description, and one promise, morphing, with nothing behind it. A consolidator's real work is deciding what to leave out, and the cheapest fix for the gap is to say so in the description.
