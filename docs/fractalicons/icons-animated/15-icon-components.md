---
title: Icon Components
id: 15
group: api-reference
description: "What each generated per-icon component contains, the props it accepts, and how variant selects the artwork."
---

Each icon (`Gear`, `Heart`, `ArrowRight`, and so on) is a small Svelte component. It holds the artwork for each of its variants and passes everything else to `AnimatedIcon`.

## What a generated component looks like

This is `Heart.svelte` in the Phosphor set, shortened:

```svelte
<script lang="ts">
	import AnimatedIcon from '../../core/AnimatedIcon.svelte';

	const VARIANTS = {
		regular: `<g fill="currentColor"><path d="M128,224S24,168,24,102…" fill="none" stroke="currentColor" stroke-width="16" …/></g>`,
		light: `<g fill="currentColor"><path d="M128,224S24,168,24,102…" fill="none" stroke="currentColor" stroke-width="12" …/></g>`,
		fill: `<g fill="currentColor"><path d="M240,102c0,70-103.79,126.66…"/></g>`
	} as const;

	type Variant = keyof typeof VARIANTS;
	type Props = Omit<AnimatedIconProps, 'svg' | 'icon' | 'viewBox'> & { variant?: Variant };

	let { variant = 'regular', ...rest }: Props = $props();

	let engine: { startAnimation(): void; stopAnimation(): void } | undefined;

	export function startAnimation(): void {
		engine?.startAnimation();
	}

	export function stopAnimation(): void {
		engine?.stopAnimation();
	}
</script>

<AnimatedIcon bind:this={engine} svg={VARIANTS[variant] ?? VARIANTS['regular']} viewBox="0 0 256 256" {...rest} />
```

The files are generated. See [Codegen Pipeline](/fractalicons/animated/docs/26-codegen-pipeline) for how.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `string` | the set's default | Phosphor: `regular`, `light`, `fill`. Remix: `line`, `fill`. Flowbite and Heroicons: `outline`, `solid`. Ionicons: `outline`, `filled`. |
| `template` | `string` | `'draw'` | Passed to `AnimatedIcon`. |
| `size` | `number` | `24` | Passed to `AnimatedIcon`. |
| `trigger` | `'hover' \| 'mount' \| 'controlled'` | `'hover'` | Passed to `AnimatedIcon`. |
| `active` | `boolean` | `false` | Passed to `AnimatedIcon`. |
| `loop` | `boolean` | `false` | Passed to `AnimatedIcon`. |
| `speed` | `number` | `1` | Passed to `AnimatedIcon`. |
| `easing` | `string \| null` | `null` | Passed to `AnimatedIcon`. |
| `label` | `string` | none | Passed to `AnimatedIcon`. |
| `color` | `string` | none | Passed to `AnimatedIcon`. |
| `class` | `string` | `''` | Passed to `AnimatedIcon`. |

Any other prop, such as `style`, `onclick` or `data-*`, is passed through as well.

Props are typed from `AnimatedIconProps`, so an unknown prop is a compile error. `variant` is a union of the set's variants. See [TypeScript](/fractalicons/animated/docs/28-typescript).

## How `variant` selects the artwork

`VARIANTS` is a plain object. Choosing a variant is an object lookup, so switching is free: no fetch, no dynamic import, and no extra work at runtime. An unknown `variant` falls back to the set's default.

## Methods

Each component re-exports the engine's `startAnimation()` and `stopAnimation()`. Bind to the component to call them. See [Imperative Control](/fractalicons/animated/docs/17-imperative-control).

## Customising one icon

Don't edit a generated file: the next `pnpm generate` overwrites it. To change one icon, copy its `.svelte` file into your own project and import the copy. See [Custom SVG Icons](/fractalicons/animated/docs/21-guide-custom-svg).
