---
title: TypeScript
id: 28
group: guides-and-advanced
description: "The types the package exports, what the per-icon props are typed as, and how to type template names and wrapper components."
---

The package is written in TypeScript and ships its own type declarations. No `@types/` package is needed.

## Exported types

```ts
import type {
	AnimatedIconProps,
	AnimatedIconData,
	IconTemplate,
	FamilySupport
} from '@fractaldesign/icons-animated';
```

- **`AnimatedIconProps`**: the props of `AnimatedIcon`.

  ```ts
  import type { AnimatedIconProps } from '@fractaldesign/icons-animated';

  let size: AnimatedIconProps['size'] = $state(24);
  ```

- **`AnimatedIconData`**: `{ body: string; viewBox: string; name?: string }`. Any icon from `@fractaldesign/icons` fits it.
- **`IconTemplate`**: a template record. See [Core Exports and Types](/fractalicons/animated/docs/18-core-exports-and-types).
- **`FamilySupport`**: one entry of the `SUPPORT` table.

## Per-icon component props

Each generated component's props are `AnimatedIconProps`, without `svg`, `icon` and `viewBox`, plus `variant`:

```ts
type Variant = 'regular' | 'light' | 'fill'; // Phosphor
```

So:

- `variant` accepts only that set's variants. `<Heart variant="bogus" />` is a compile error.
- Any prop that is not in `AnimatedIconProps` is a compile error, such as `svg` on a per-icon component.
- The component exposes `startAnimation()` and `stopAnimation()`, so `bind:this` is typed too.

The type-checking covers the props the component declares. Your own component that wraps an icon can add its own typed props, as shown below.

## Typing template names

`template` is a `string`, and `TEMPLATE_IDS` is a `string[]`. To get a union of the ids, write the list yourself:

```ts
import { TEMPLATE_IDS } from '@fractaldesign/icons-animated';

const TEMPLATE_NAMES = [
	'draw', 'cascade', 'pop', 'spin', 'jelly', 'orbit', 'assemble', 'trace',
	'tada', 'flip', 'swing', 'wave', 'march', 'boil', 'glitch', 'native-draw',
	'wipe', 'rise', 'iris', 'split', 'drop', 'stamp'
] as const;

type TemplateName = (typeof TEMPLATE_NAMES)[number];

// check at runtime that the list matches the package
if (TEMPLATE_NAMES.length !== TEMPLATE_IDS.length) throw new Error('template list is out of date');
```

Then use `TemplateName` for your own props or state.

## A wrapper component

To accept any icon from a set as a prop, type it as a `Component`:

```svelte
<script lang="ts">
	import type { Component } from 'svelte';
	import { Gear } from '@fractaldesign/icons-animated/phosphor';

	let {
		icon = Gear,
		...rest
	}: {
		icon?: Component<any>;
		[key: string]: unknown;
	} = $props();

	const Icon = $derived(icon);
</script>

<Icon {...rest} />
```

Use `$derived` to assign the component to a capitalised name. Svelte treats a lowercase tag as an HTML element.

## Custom SVG strings

`svg` is a `string`. The package does not check its contents. If you want a stricter type for your own markup, a branded string type works, but usually a plain `string` is enough.

## Where the types live

| Import | Types |
| --- | --- |
| `@fractaldesign/icons-animated` | `AnimatedIconProps`, `AnimatedIconData`, `IconTemplate`, `FamilySupport` |
| `@fractaldesign/icons-animated/phosphor` (and each other set) | the per-icon `Props` interface |

The package's `exports` map points each entry at its own `.d.ts`. Editors resolve the types with no extra setup, provided your `tsconfig.json` uses `"moduleResolution": "bundler"` or `"NodeNext"`.
