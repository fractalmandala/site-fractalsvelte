---
title: Codegen Pipeline
id: 26
group: guides-and-advanced
description: "For maintainers: how scripts/generate.mjs and scripts/transform.mjs turn vendored SVG folders into per-icon Svelte components."
---

`scripts/generate.mjs` reads the vendored SVGs and writes one Svelte component per icon, plus an `index.ts` for each set. `scripts/transform.mjs` holds the rules it uses, and is covered by tests.

## Running it

From `packages/icons-animated`:

```sh
pnpm generate            # vendor/icons → src/lib/<set>/
pnpm test                # the transform tests
pnpm build               # generate, then the package build
```

`pnpm generate` runs `node scripts/generate.mjs`. It also accepts `--from <dir>` and `--out <dir>`, which read and write somewhere else. That is useful for comparing a candidate source with the published build.

The output folder for each set is removed and rebuilt on every run, so nothing stale is left behind. Don't put hand edits in `src/lib/<set>/`.

## What it produces

For each entry in `SETS`:

```
src/lib/<set>/
  icons/
    Gear.svelte
    Heart.svelte
    …
  index.ts
```

## The `SETS` configuration

`SETS` in `scripts/transform.mjs` lists the sets:

```js
{
	name: 'phosphor',
	variants: {
		regular: 'vendor/icons/phosphor-regular',
		light:   'vendor/icons/phosphor-light',
		fill:    'vendor/icons/phosphor-fill',
	},
	defaultVariant: 'regular',
	nameFromFile: stripVariant,
	stripSuffix: { fill: '-fill', light: '' },
},
```

- `name`: the subpath and the folder name.
- `variants`: each variant's name and its folder under the package.
- `defaultVariant`: the variant used when none is given.
- `nameFromFile`: the function that turns a file name into an icon name.
- `stripSuffix`: an optional per-variant suffix to remove before `nameFromFile` runs.

All five current sets use `stripVariant`, which removes `-<variant>` from the end of the file name.

## The steps

### 1. Read the variants

For each variant folder, the script reads every `.svg` file in name order. A folder that does not exist is reported as `missing` and skipped.

### 2. Name each icon

The name of each file comes from `iconNameOf`. Files from different variants that give the same name are grouped as one icon. An icon needs a file in at least one variant.

### 3. Read the viewBox

The viewBox is read from the file's `<svg>` tag. If the icon has files in more than one variant, the viewBox from the last variant read is used. Each icon keeps its own viewBox, so a set can have icons on different grids.

### 4. Clean the artwork

`stripSvgWrapper` turns a file into the markup the component embeds:

1. Removes the outer `<svg>` tag and its closing tag.
2. Removes invisible rectangles: `<rect fill="none">` without a stroke. A rectangle with a stroke is a real outline and is kept.
3. In inline styles, changes `stroke-width:2px` to `stroke-width:2`, so the width is in viewBox units and scales with the icon.
4. Replaces the hard-coded foreground colours `#000`, `#000000`, `#0F172A` and `#0f172a` with `currentColor`.
5. Wraps the result in `<g fill="…">`. The fill is the svg's own `fill` attribute, or `currentColor` when there is none. Fill-only icons whose paths have no fill then take the text colour, rather than the default black.

### 5. Write each component

`renderComponent` writes a `.svelte` file that holds every variant and the default. For `Heart`:

```svelte
<script lang="ts">
	import AnimatedIcon from '../../core/AnimatedIcon.svelte';

	const VARIANTS = { regular: `…`, light: `…`, fill: `…` } as const;

	type Variant = keyof typeof VARIANTS;
	type Props = Omit<AnimatedIconProps, 'svg' | 'icon' | 'viewBox'> & { variant?: Variant };

	let { variant = 'regular', ...rest }: Props = $props();

	let engine: { startAnimation(): void; stopAnimation(): void } | undefined;

	export function startAnimation(): void { engine?.startAnimation(); }
	export function stopAnimation(): void { engine?.stopAnimation(); }
</script>

<AnimatedIcon bind:this={engine} svg={VARIANTS[variant] ?? VARIANTS['regular']} viewBox="0 0 256 256" {...rest} />
```

Props are typed from `AnimatedIconProps`, and every other prop passes through to `AnimatedIcon`. The component re-exports the engine's methods, which it forwards through `bind:this`.

### 6. Write the barrel

`index.ts` has one line per icon:

```ts
export { default as Heart } from './icons/Heart.svelte';
```

This is the file the subpath points to. Bundlers keep only the lines that are imported. See [Tree Shaking](/fractalicons/animated/docs/24-tree-shaking).

## Name rules

`toComponentName` makes each name a valid component name:

- Each part between hyphens is capitalised, and the hyphens are removed: `arrow-right` becomes `ArrowRight`.
- A name that starts with a digit gets an `Icon` prefix: `24-hours` becomes `Icon24Hours`.

## Tests

`scripts/transform.test.mjs` covers the rules above: the name stripping, the viewBox, the wrapper removal, the colours and the component output. Run it with `pnpm test`. Change a rule and its test together.

## Gotchas

- **Don't hand-edit generated files.** The next run overwrites them.
- **Names must be stable.** If `nameFromFile` changes, every import of an icon breaks. Change it only with a major version.
- **Missing folders are not an error.** The script prints `missing` and carries on, so check the counts it prints.
- **Non-standard viewBoxes are kept as they are.** The script does not rescale an icon to a common grid.
