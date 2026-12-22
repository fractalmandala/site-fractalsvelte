---
title: AnimatedIcon
id: 14
group: api-reference
description: "The full prop table for the AnimatedIcon component, its exported methods, and the markup it renders."
---

`AnimatedIcon` is the engine behind every icon. Import it from the package root:

```svelte
<script>
	import { AnimatedIcon } from '@fractaldesign/icons-animated';
</script>

<AnimatedIcon svg={mySvgString} template="spin" size={32} />
```

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `svg` | `string` | none | Inner SVG markup, with no `<svg>` wrapper. Ignored when `icon` is set. |
| `icon` | `AnimatedIconData` | none | An icon from `@fractaldesign/icons`: `{ body, viewBox, name? }`. Takes precedence over `svg`, and its `viewBox` is used. |
| `viewBox` | `string` | `'0 0 256 256'` | The coordinate space of `svg`. Ignored when `icon` is set. |
| `template` | `string` | `'draw'` | A template id. See [Templates Catalog](/fractalicons/animated/docs/16-templates-catalog). |
| `size` | `number` | `24` | Width and height in pixels. |
| `trigger` | `'hover' \| 'mount' \| 'controlled'` | `'hover'` | See [Triggers](/fractalicons/animated/docs/08-triggers). |
| `active` | `boolean` | `false` | With `trigger="controlled"`, animates while `true`. |
| `loop` | `boolean` | `false` | Repeats the template forever. See [Loop](/fractalicons/animated/docs/12-loop). |
| `speed` | `number` | `1` | Speed multiplier. See [Speed](/fractalicons/animated/docs/09-speed). |
| `easing` | `string \| null` | `null` | Overrides the template's easing. See [Easing](/fractalicons/animated/docs/10-easing). |
| `label` | `string` | none | The accessible name. See [Accessibility](/fractalicons/animated/docs/27-accessibility). |
| `color` | `string` | none | Sets the inline `color` style. |
| `class` | `string` | `''` | Extra classes on the wrapper. |

Any other attribute, such as `style`, `id`, `data-*` or an event handler, is passed to the wrapper `<div>`.

`AnimatedIcon` takes either `svg` or `icon`. With neither, it renders an empty SVG.

## Exported methods

When you bind to the `AnimatedIcon` component itself, you get two methods:

```svelte
<script>
	import { AnimatedIcon } from '@fractaldesign/icons-animated';

	let icon = $state();
</script>

<AnimatedIcon bind:this={icon} svg={mySvg} template="draw" trigger="controlled" />
<button onclick={() => icon.startAnimation()}>Play</button>
<button onclick={() => icon.stopAnimation()}>Reset</button>
```

### `startAnimation(): void`

Stops any running animation, then starts the current template. It reads the current values of `template`, `loop`, `speed` and `easing`. It does nothing when the user has asked for reduced motion.

### `stopAnimation(): void`

Cancels the running animations and clears the inline styles the template set. The icon returns to its resting state.

The generated per-icon components, such as `Gear`, re-export these two methods too. See [Icon Components](/fractalicons/animated/docs/15-icon-components).

## Rendered markup

```html
<div class="animated-icon {class}" role="img" aria-label="{label}" style="color: …">
	<svg width="24" height="24" viewBox="0 0 256 256" style="overflow: visible; display: block;">
		…icon body…
	</svg>
</div>
```

- Without a `label`, the wrapper has `aria-hidden="true"` and no `role`.
- With a `label`, the wrapper has `role="img"` and `aria-label`.
- The `<svg>` has `xmlns="http://www.w3.org/2000/svg"`.

## How it reacts to changes

The component has two effects:

1. **Mount.** With `trigger="mount"`, it calls `startAnimation()` once the SVG is available.
2. **Controlled.** With `trigger="controlled"`, it calls `startAnimation()` when `active` becomes `true` and `stopAnimation()` when it becomes `false`. The cleanup also runs `stopAnimation()`, so changing `trigger`, `active` or `svg` cancels a running animation.

## Types

```ts
import type { AnimatedIconProps, AnimatedIconData } from '@fractaldesign/icons-animated';
```
