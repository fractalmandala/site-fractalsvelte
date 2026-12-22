---
title: Usage
id: 4
group: getting started
description: "The three ways to use the package: per-icon components, AnimatedIcon with your own SVG, and AnimatedIcon with an icon from @fractaldesign/icons."
---

There are three ways to use the package. Each one takes the same animation props.

## Option A: per-icon components

Import a named component from a set and use it directly:

```svelte
<script>
	import { Gear, Heart, ArrowRight } from '@fractaldesign/icons-animated/phosphor';
</script>

<Gear template="spin" size={24} />
<Heart template="jelly" size={32} variant="fill" />
<ArrowRight template="draw" size={20} />
```

Per-icon components accept the shared props below, plus `variant`. See [Icon Components](/fractalicons/animated/docs/15-icon-components).

Use this for most UI: buttons, navigation, toolbars and list rows.

## Option B: `AnimatedIcon` with your own SVG

Pass the inner markup of an SVG as a string:

```svelte
<script>
	import { AnimatedIcon } from '@fractaldesign/icons-animated';
</script>

<AnimatedIcon
	svg={`<circle cx="128" cy="128" r="96" fill="none" stroke="currentColor" stroke-width="16"/>`}
	template="spin"
	size={48}
/>
```

Use this for a shape that is not in any set. See [Custom SVG Icons](/fractalicons/animated/docs/21-guide-custom-svg).

## Option C: `AnimatedIcon` with an icon from `@fractaldesign/icons`

Pass an icon from the `@fractaldesign/icons` package with the `icon` prop. Its `viewBox` is used automatically:

```svelte
<script>
	import { AnimatedIcon } from '@fractaldesign/icons-animated';
	import { phosphorHeart } from '@fractaldesign/icons/phosphor';
</script>

<AnimatedIcon icon={phosphorHeart} template="pop" trigger="hover" size={32} />
```

`@fractaldesign/icons` is not a dependency of this package. Any object with a `body` string and a `viewBox` string works.

## Shared props

Every option accepts these:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `template` | `string` | `'draw'` | One of the 22 template ids. See [Templates Catalog](/fractalicons/animated/docs/16-templates-catalog). |
| `size` | `number` | `24` | Width and height in pixels. |
| `trigger` | `'hover' \| 'mount' \| 'controlled'` | `'hover'` | When the animation runs. See [Triggers](/fractalicons/animated/docs/08-triggers). |
| `active` | `boolean` | `false` | Drives the animation when `trigger="controlled"`. |
| `loop` | `boolean` | `false` | Repeat the animation forever. |
| `speed` | `number` | `1` | Speed multiplier: `2` is twice as fast. |
| `easing` | `string \| null` | `null` | Overrides the template's easing. `null` keeps the template's own. |
| `label` | `string` | none | The accessible name. Without it the icon is hidden from assistive technology. |
| `color` | `string` | inherited | Any CSS colour for the icon. |
| `class` | `string` | `''` | Extra class on the wrapping `<div>`. |

Per-icon components also accept `variant`. Its values depend on the set. See [Icon Type](/fractalicons/animated/docs/07-icon-type).

`AnimatedIcon` also takes `svg`, `icon` and `viewBox`. See [AnimatedIcon](/fractalicons/animated/docs/14-animated-icon).

## Mixing the options

The options compose freely:

```svelte
<script lang="ts">
	import { AnimatedIcon, TEMPLATE_IDS, type AnimatedIconProps } from '@fractaldesign/icons-animated';
	import { Gear } from '@fractaldesign/icons-animated/phosphor';

	let size: AnimatedIconProps['size'] = $state(24);
</script>

<Gear {size} template="spin" />
<AnimatedIcon svg={myCustomSvg} template={TEMPLATE_IDS[2]} {size} />
```
