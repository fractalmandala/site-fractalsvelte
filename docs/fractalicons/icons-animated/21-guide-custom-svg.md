---
title: Custom SVG Icons
id: 21
group: guides-and-advanced
description: "Animate an icon that is not in any set: pass SVG markup with the svg prop, use an icon from @fractaldesign/icons with the icon prop, and set the viewBox for your own grid."
---

When the icon you need is not in a set, animate it with `AnimatedIcon`. There are two ways to pass it in: your own SVG markup with `svg`, or an icon from `@fractaldesign/icons` with `icon`.

## Your own SVG

```svelte
<script>
	import { AnimatedIcon } from '@fractaldesign/icons-animated';
</script>

<AnimatedIcon
	svg={`<circle cx="128" cy="128" r="96" fill="none" stroke="currentColor" stroke-width="16"/>`}
	template="draw"
	size={48}
/>
```

`svg` is the **inner** markup: the shapes, with no `<svg>` tag around them. The component adds the `<svg>` tag, with the `viewBox` you give it.

The default `viewBox` is `0 0 256 256`. For another grid, pass `viewBox`:

```svelte
<AnimatedIcon
	svg={`<path d="M4 4h16v16H4z" fill="none" stroke="currentColor" stroke-width="2"/>`}
	viewBox="0 0 24 24"
	template="pop"
/>
```

Use the grid your artwork was drawn on. A 24-unit icon with the default viewBox would render at about a tenth of its size.

## An icon from `@fractaldesign/icons`

```svelte
<script>
	import { AnimatedIcon } from '@fractaldesign/icons-animated';
	import { phosphorHeart } from '@fractaldesign/icons/phosphor';
</script>

<AnimatedIcon icon={phosphorHeart} template="pop" size={32} />
```

The `icon` prop reads `body` and `viewBox` from the icon. The artwork is drawn inside a group with `fill="currentColor"`, so shapes without their own fill take the text colour and the `color` prop. `@fractaldesign/icons` is not a dependency of this package. Any object with `body` and `viewBox` strings works.

## Which shapes the templates animate

The templates act on these elements inside your markup:

- `path`
- `circle`
- `line`
- `polyline`
- `polygon`
- `ellipse`
- `rect`

Anything else, such as `<use>`, `<image>` or a nested `<svg>`, is not animated by the templates. Keep the artwork to these shapes.

## Colour

Use `currentColor` for fills and strokes, so the icon follows the text colour and the `color` prop:

```svelte
<!-- follows the theme -->
<AnimatedIcon svg={`<path d="…" fill="none" stroke="currentColor" stroke-width="16"/>`} />

<!-- ignores the theme -->
<AnimatedIcon svg={`<path d="…" fill="#000"/>`} />
```

## Preparing SVG from a design tool

1. Export the icon as SVG.
2. Open the file in a text editor.
3. Copy everything between the opening and closing `<svg>` tags. That is your `svg` string.
4. Delete any full-size background `<rect>` with `fill="none"`.
5. Replace fixed colours with `currentColor`.
6. Note the `viewBox` on the outer tag and pass it as the `viewBox` prop.

## Reusing a custom icon

Define the markup once, and wrap it in a component:

```svelte
<!-- src/lib/icons/LogoTriangle.svelte -->
<script>
	import { AnimatedIcon } from '@fractaldesign/icons-animated';

	const SVG = `<path d="M128 32 L224 224 L32 224 Z" fill="none" stroke="currentColor" stroke-width="16" stroke-linejoin="round"/>`;

	let { ...rest } = $props();
</script>

<AnimatedIcon svg={SVG} {...rest} />
```

Use it like any shipped icon: `<LogoTriangle template="draw" />`.

## A worked example

A loading spinner made from one arc:

```svelte
<script>
	import { AnimatedIcon } from '@fractaldesign/icons-animated';

	const SPINNER = `
		<circle cx="128" cy="128" r="96" fill="none" stroke="currentColor"
			stroke-width="16" stroke-linecap="round"
			stroke-dasharray="150 600" stroke-dashoffset="0"/>
	`;
</script>

<AnimatedIcon svg={SPINNER} template="spin" trigger="mount" loop size={32} label="Loading" />
```

`stroke-dasharray="150 600"` leaves a quarter of the circle visible. `spin` turns the whole SVG, and `loop` keeps it turning.
