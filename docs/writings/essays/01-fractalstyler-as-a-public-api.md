---
title: "Building a styling system as a public API: Fractalstyler from tokens to shells"
dek: "Six layers, a registry of 504 classes and one rule: a consumer codes against the contract, and the stylesheets stay out of sight."
kind: Guide
projects: fractalstyler, elyx/fs-v1, fractalsvelte (docs site), styles-intellisense
status: fractalstyler - published (npm, 1.3.0 in package.json at time of writing); styles-intellisense - published; fractalsvelte - published; elyx/fs-v1 - an earlier iteration kept for reference, not indexed
date: 2026-10-21
---

# Building a styling system as a public API: Fractalstyler from tokens to shells

A consumer of Fractalstyler writes this, and nothing else, to build a metrics row:

```svelte
<div class="grid-4 gap-sm">
	<div class="card box ycenter xcenter gap-xs" data-variant="primary" data-pad="sm">
		<span class="text-xl weight-600 text-primary">99.98%</span>
		<span class="text-xs text-muted">Availability</span>
	</div>
</div>
```

There is no `<style>` block, no `style` attribute, no custom property declared in the component. Every word in every `class` attribute resolves to a row in `registry.json`, and every `data-*` attribute resolves to a typed union in `libTypes.ts`. That snippet is lifted from the `responsive-metrics-grid` entry in `data/recipes.json`, one of eight recipes the package ships. The recipe is the finished result of this guide. The rest of it explains how a system arrives at the point where such a snippet can be checked by a machine.

The argument is simple to state and costly to honour. A styling system has two audiences, the person typing a class name and the tool deciding whether that name exists, and both need the same artefact: a closed list. Fractalstyler treats the list as the product. The Sass that generates it is an implementation, free to change, while the list and the tokens behind it are a contract, and the six layers (L0 to L5) exist to keep that contract small enough to enumerate. The repo's README says the library is "a work in constant progress" with "breaking changes each bump", so what follows describes a design at 1.3.0 and not a promise of stability.

## The contract has three surfaces

The package's own configuration reference splits the public surface into three kinds, and the split is the most useful thing in it.

**Sass variables** are the compile-time surface. `_00_config.sass` holds seven of them: `$steps`, `$gap-families`, `$pad-families`, `$mar-families`, `$frame-ratios`, `$breakpoints` and `$shadow-specs`. You edit them in place and recompile. **Runtime properties and `data-*` attributes** are the second surface: `--space-md`, `data-mode="dark"`, `data-variant="ghost"`, changed in the browser with no build. **Classes** are the third, baked at compile time from the first and themed at run time by the second.

Mixing the three is how styling systems rot. A class that reads a Sass variable at compile time cannot be themed at run time; a custom property that no class reads is decoration. The configuration reference lists five tokens in exactly that state (observed in its own tables): `--bg-button`, `--state-selected`, `--accent-orange`, `--accent-green` and `--shadow-umbra` are declared and "reserved", with no consumer. A contract that admits its dead letters is easier to trust than one that does not.

[Amrit: mark here which layers you specified yourself and which an agent generated from your specification, and how the output was checked. The source does not record this.]

## L0: tokens and the one mandatory attribute

L0 is `_00_tokens.sass` plus a thin `_01_base.sass`. The tokens file defines two authoring mixins, `=light-theme-tokens` and `=dark-theme-tokens`, and applies them under attribute selectors:

```sass
[data-mode='dark']
	+dark-theme-tokens

[data-mode='light']
	+light-theme-tokens
```

Colour roles live inside the mixins, not in `:root`. The consequence is a rule the reader must not miss: **without a `data-mode` attribute on `<html>`, no colour token is defined at all.** Mode-independent material (the type scale, the space scale, radii, motion, shell geometry) sits in `:root`.

Three decisions in L0 deserve a sentence each.

The space scale is multiplicative from one unit. `--unit-space` is `0.25rem`, and the eight rungs are multiples of it: `xs` is 1x, `sm` 2x, `md` 3x, `bs` 4x, `lg` 6x, `xl` 8x, `2xl` 12x, `3xl` 16x, which at a 16px root gives 4, 8, 12, 16, 24, 32, 48 and 64px. Naming the alternatives is a matter of judgement: a pixel ladder would ignore the root font size, and a fluid ramp would make every gap a function of the viewport. A rem multiple keeps gaps predictable and still follows the user's browser settings.

The type scale has fixed floors at `--text-xs` (`0.67rem`) and `--text-sm` (`0.75rem`) and fluid rungs from `--text-md` to `--text-5xl`, each a `clamp()` with literal values, for instance `--text-lg: clamp(1.2rem, 1.1156rem + 0.375vw, 1.4063rem)`. Working the arithmetic on those literals (a calculation from the source, not a measurement in a browser) shows a ratio of 1.2 between rungs at the narrow end and 1.25 at the wide end. The configuration reference describes the scale as "compounded - not fluid interpolation", which the clamps contradict, and `--text-scaling: 1.25` is declared but read by nothing. That is one of two places where the prose reference has drifted from the source, and the second is below. When the two disagree, the Sass wins, because the registry is generated from it.

[Amrit: the `clamp()` literals have the shape of a fluid type-scale generator's output. If one such as Utopia produced them, credit it here with a link.]

Elevation is built in two channels. `_00_config.sass` loops over `$shadow-specs`, eight steps each with a key layer and an ambient layer, and emits `--shade-xs` through `--shade-3xl`, each prefixed with `var(--shadow-rim)`. The `.shadow-*` classes read a separate `--shadow-*` channel that the mode mixins define with per-mode alphas. Two channels for one idea is a flaw in my judgement, and the reference concedes part of it when it files `--shade-*` as a "reserved elevation channel" that no class reads.

## L1: dimensions generated from maps

L1 is the part of the system a reader would not want to write by hand, so it is generated. `_02_dimensions.sass` opens with three nested loops:

```sass
@each $name, $prop in $gap-families
	@each $step in $steps
		.#{$name}-#{$step}
			#{$prop}: var(--space-#{$step})
```

`$gap-families` is the map `(gap: gap, rgap: row-gap, cgap: column-gap)`. Its keys become class prefixes and its values become CSS properties. The padding and margin maps follow the same contract, seven families each, so three maps and eight steps yield 17 families times 8 steps, 136 classes, from about ten lines of Sass.

The map is the interface, and adding to it shows how. Append `'21-9': '21 / 9'` to `$frame-ratios` and `.frame-21-9` compiles, since `_05_layouts.sass` loops over the map with `@each $name, $ratio in $frame-ratios`. Delete a key and its classes cease to exist. A consumer's mental model (a class name is a family prefix plus a step) matches the generator's, so no documentation has to bridge the two.

The map has one sharp edge, flagged in the reference. A new step in `$steps` emits classes for all 17 families, but only if a matching `--space-<step>` token exists. Otherwise the emitted `var()` points at nothing and the class silently does nothing. The Sass compiles; the page is wrong. A closed world needs a check here and the linter does not yet have one (a gap, returned to at the end).

Radii follow the same discipline with six channels, `--radius-xs` at 2px through `--radius-lg` at 32px and `--radius-full`, and classes `.radius-xs` to `.radius-full`. Control heights are `--height-sm` to `--height-lg` at 20, 24, 28 and 32px, and `--height-xl` at 40px exists as a token with no class consuming it.

## L2: containers and the alignment grammar

L2 holds the three primitives that every layout is composed from: `.box` (a flex column), `.row` (a flex row) and `.grid`. Alignment is expressed as modifiers that nest under their base:

```sass
.row
	display: flex
	flex-direction: row
	&.xcenter
		justify-content: center
	&.ycenter
		align-items: center
```

The skill file that agents read says it plainly: modifiers "only resolve on a container", so `.row.xcenter` works and a bare `.xcenter` does not exist. Axis names are physical (`x` is always horizontal, `y` always vertical), a decision the source records as Contract 4 without giving its reason. The effect is visible in the Sass: a `.box.xcenter` sets `align-items: center` because the box is a column, and a `.row.xcenter` sets `justify-content: center` because the row is not. The class name encodes what the viewer sees, and the layer supplies the property that produces it. Anyone reading markup can predict the result without recalling the flex direction.

Physical axes mean the system is half logical and half physical: `px` and `py` map to `padding-inline` and `padding-block`, while `x` and `y` in the alignment grammar never flip. A consumer who needs right-to-left layouts will meet that seam (observation from the source, untested in an RTL page).

L2 also owns the first component-like classes: `.card`, `.chip`, `.prose-section`, `.page-header` and `.inputs-wrapper`. The line between container and component blurs here, and a card with three `data-*` axes of its own sits closer to a component than to a container.

## L3: layouts as stepping rules

L3 is `_05_layouts.sass`, and its only real content is the grid ladder. `.grid-2` through `.grid-6` are pure column steppers with no gap of their own. The header comment gives the reason: "a default gap is an opinion the system doesn't hold", so the consumer composes `.gap-*` explicitly.

The stepping follows what the source calls the gridding golden rules, and these are the rules a designer can check by eye:

- exactly three items step 3 to 1, never 2+1
- four items, or any multiple of four, step 4 to 2 to 1, never 3+1
- six items step 6 to 3 to 2 to 1

`.grid-4` therefore renders one column below 1025px, two between 1025px and 1280px, and four from 1281px. Those thresholds are literals in `_05_layouts.sass` and never read `$breakpoints`, which is the config reference's own caveat: the map is "not a complete seam inventory". The shell layer hardcodes a related set. Anyone changing a breakpoint has to grep for `1025px` as well as editing the map.

The rest of L3 is small: `.cspan-1` to `.cspan-8`, `.card-grid` built on `repeat(auto-fit, minmax(min(var(--card-min), 100%), 1fr))`, `.prose` for the reading measure, the seven `.frame-*` aspect ratios, and `.reel`.

## L4: shells

A shell is the page frame: header, rails, main, footer. `_06_shells.sass` implements one canonical markup, `.app-shell` containing `.app-header`, `.app-main` (with `.sidebar-left`, `.main-section`, `.sidebar-right`) and `.app-footer`. The file's opening comment states the rule that makes it a contract: "canonical markups are canon: every class here implements the markup registered in the registry."

Geometry comes from tokens: `--header-height` is 64px, `--footer-height` 32px, `--fit-height` their sum, `--sidebar-width` 280px, and `--content-clamp` 1600px. Breakpoints come partly from `$breakpoints` (`md` 768px, `bs` 1024px, `lg` 1280px), which the shells read into local variables, and partly from literals. The left rail appears from 1025px and the right rail from 1281px; at 1024px and below, adding `.open` to `.app-shell` turns the left rail into a fixed drawer at `--z-modal`.

The layers share a quiet structural fact, found by reading the `@use` lines of each partial. `_02_dimensions`, `_03_typography`, `_05_layouts`, `_06_shells`, `_07_interactions`, `_08_visuals` and `_09_own` import `00_config` and `00_tokens` and nothing else. `_01_base` and `_04_containers` import nothing at all. The layers never read each other. The ordering L1 to L5 lives in `index.sass`, which lists the partials in cascade order, and in the markup, where a consumer composes a class from each layer on one element: `card box ycenter gap-xs` draws from L2, L2, L2 and L1, and the shell around it from L4. Tokens feed every layer. Composition happens at the point of use, which is why the registry can carry a `layer` field per class without any layer depending on another.

## L5: dress, and the attribute axes

L5 covers typography, interactions and visuals, three files: `_03_typography.sass`, `_07_interactions.sass` and `_08_visuals.sass`. It holds 215 of the 504 registry rows (measured by counting `layer` values in `registry.json` on 21 October 2026), the largest layer by a wide margin.

The interesting part is how buttons, inputs and cards take variation. Instead of `.btn-primary-lg-round`, the system uses four orthogonal `data-*` axes: `data-variant`, `data-size`, `data-shape` and, for cards only, `data-pad`. The allowed values live in one file as runtime arrays with derived types:

```ts
export const SIZES = ['sm', 'md', 'bs', 'lg'] as const;
export type DataSize = (typeof SIZES)[number];
```

The header comment of `libTypes.ts` explains why the array comes first: types are erased, so a demo that needs to enumerate a union at run time would otherwise re-list the members by hand and "silently drift". A picker iterates `SIZES`; the compiler checks against `DataSize`; there is one list.

The axes apply selectively, and the reference lists the exceptions in a table: `.card` has no `data-size`, `.input` and `.select` take only five of the nine variants, `iconbox` is button-only. Each exception reads as a deliberate hole. Two axes of four values each give 16 buttons only if every cell is designed, and the system leaves undesigned the ones it has no use for.

A small runtime, `presets.svelte.ts`, can write these attributes onto live markup. It is a Svelte 5 class holding `$state` fields, hydrating from `localStorage` under `fractalstyler:presets`, and it never overwrites an attribute the markup already declares. The comment on `VARIANT_TARGETS` records why variant is class-qualified: a bare `<button>` stays unstyled "by design", and stamping a variant onto it "would silently invent styling the markup never asked for".

## The registry as the interface

`registry.json` is where the contract becomes machine-readable. Each row carries `class`, `kind`, `layer`, `property`, `file`, `description` and `example`. The row for `.gap-md` reads `gap: var(--space-md)` with the example `<div class="gap-md">` and a description naming the generator that made it. On 21 October 2026 the file held 504 rows:

| Layer | Rows | Source files |
| --- | --- | --- |
| L0 | 2 | `_01_base.sass` |
| L1 | 154 | `_02_dimensions.sass` |
| L2 | 75 | `_04_containers.sass` |
| L3 | 20 | `_05_layouts.sass` |
| L4 | 17 | `_06_shells.sass` |
| L5 | 215 | `_03`, `_07`, `_08` |
| Custom | 21 | `_09_own.sass` |

Those counts came from reading `registry.json` directly. The prose docs disagree with them: the README and `configurations-api.md` both say 498 classes, with L3 at 19, L4 at 16 and L5 at 195. The registry is regenerated by `pnpm registry`; the prose is edited by hand. This is the second and larger place where the written reference has fallen behind: its colour table still lists a yellow `--theme-color` of `#FFD000`, while `_00_tokens.sass` now sets `#22c55e`. A regenerated artefact and a hand-written one drift at different rates, and in this package the hand-written one loses.

The lesson for anyone building such a system is to generate everything a reader will quote. The package already does this for `REGISTRY.api.md`, `browser.html` and the skill reference files, and the cure for the stale tables is to extend the generator to them.

## Enforcement: the linter and the policy file

A contract no tool checks is a suggestion. `fractalstyler lint` checks three things in Svelte files: no scoped `<style>` block (`fs/no-in-component-styles`), no `style="..."` attribute (`fs/no-inline-styles`) and no class missing from the registry (`fs/unknown-class`). Stylesheets get a token-purity check (no raw hex, no literal over 2px) and Sass files get interpolation and radius checks.

I wrote a throwaway `Bad.svelte` with an inline style, a `<style>` block and a class called `card-wide`, and ran the shipped `lint/cli.mjs` on it. Observed output, trimmed and reflowed:

```text
[FRACTALSTYLER] Found 3 system contract violations:
  fs/no-in-component-styles  src/Bad.svelte:4  <style> block detected
  fs/no-inline-styles        src/Bad.svelte:1  style=
  fs/unknown-class           src/Bad.svelte    .card-wide
    Class ".card-wide" is not in the system registry. Did you mean one of these?
      - .card-title
      - .card-grid
      - .card-desc
Result: 3 errors, 0 warnings.
```

The linter's suggestions come from a fuzzy matcher over the registry, and each diagnostic carries a rationale and a "prescriptive agent fix". That second field shows who the output is for. An agent will read it and edit again, so each diagnostic names a replacement alongside the fault.

The linter is paired with `config/policy.json`, which declares `"mode": "closed-world"`, lists eight forbidden constructs (`unknown-class`, `style-block`, `style-attribute`, `new-css-selector`, `new-sass-variable`, `new-css-custom-property`, `arbitrary-value-class`, `unverified-dynamic-class`) and sets `"onCoverageGap": "stop-and-report"` with `"allowAutomaticFallback": false`. When the vocabulary cannot express a design, the instruction to an agent is to stop and say so. The same file fixes the workflow as `discover`, `compose`, `validate`.

The MCP server (`fractalstyler-mcp`) exposes the same registry as eight tools, among them `search_classes`, `snap_to_tokens` and `lint_markup`. It works by nearest neighbour against a small table of approximate pixel values (`lg` is 24px in that table), so a Figma padding of 24px becomes `.pad-lg` without a human consulting the scale. The table is hand-copied into the server, one more surface the validator does not cover.

## Where the contract broke in practice

An honest account of this system includes the day its own recipe file was found to be lying. The 1.1.0 changelog records it: `data/recipes.json` "shipped `.kbd`, `.dialog`, `.popover`, `.avatar`, `.active`, `.switch-track`, `.pad-x-*`, `.border-top`, `.pad-0` and `.square-6`, none of which exist", and `get_recipes` served the file verbatim to agents. The classes were plausible, which is the whole problem with them. The fix was `validate-deck.ts`, which now checks every class named in a recipe against the compiled stylesheet, and the recipes were rewritten, with their notes now stating what is absent ("There is no .avatar class - .chip carries the initials").

The validator does not walk `mcp/`, `cli/`, `data/` or the presets runtime beyond that, a limit the configuration reference states. A second known contradiction sits in the source: a comment in `presets.svelte.ts` says `.button` "is not a standalone class", while the 1.1.0 changelog and `_07_interactions.sass` make it one (`button, .button` as a single selector list). The comment is stale and the changelog is right, a small instance of the same disease.

Then there is the escape hatch. `_09_own.sass` is the sanctioned extension point, 125 lines in this repository, holding the site logomotif, a CSS-driven mascot and the `fsx-accordion` family. Its existence admits that no closed vocabulary covers every page. What a consumer does with it is a separate matter and the subject of a later essay in this series.

## Using it: track, or eject

Two ways to hold the styles, both from the README. Tracking installs the package and imports the Sass or the compiled CSS:

```sh
pnpm add -D @fractaldesign/fractalstyler
```

```sass
@use '@fractaldesign/fractalstyler/styles' as *
```

The compiled stylesheet at `dist/css/fractalstyler.css` weighs 54,973 bytes, and the minified file 46,686 bytes (both measured with `ls -la` on the built output, uncompressed). Plain CSS consumers import `@fractaldesign/fractalstyler/css` and need no Sass toolchain.

Ejecting copies the layers, palette modules and registry builder into the project:

```sh
npx @fractaldesign/fractalstyler eject
```

The result is `src/lib/styles/`, with the partials and a seeded `_09_own.sass`, plus `src/lib/palette/` and `scripts/build-registry.mjs`. The README's drift warning is blunt: an ejected copy "no longer tracks the package", and upgrades stop arriving from npm. The linter keeps working against the local copy, which is the reason to eject at all. For a consumer who needs to own the contract, the choice buys freedom and costs every future fix.

To get completions inside `class="..."`, the VS Code extension reads the same registry and finds the styles folder by probing `src/lib/styles`, then the package's `dist/styles` under `node_modules`, then `src/styles`, then `styles`. A later guide in this series covers that indexer.

## The limitation you will hit first

The registry is a list of names, and a name can be present while its behaviour is incomplete. `data-shape="square"` is defined for buttons, inputs and selects but not for `.card`. A new `$steps` entry without its token compiles to nothing. A breakpoint edited in the map leaves four literals behind in the layout and shell files. Each of these passes the unknown-class check, because the class exists, and each produces a page that is wrong. The linter closes the vocabulary and leaves the semantics open.

The next piece of work on the contract is therefore a second kind of check, one that validates values against the layers they belong to: that every step has its token, that every media query literal matches the map, that every axis value exists on every target that claims it. Until that exists, treat the registry as authoritative for what a class is called and the Sass as authoritative for what it does.
