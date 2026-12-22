---
title: Triggers
id: 8
group: customization
description: "hover, mount and controlled: when each one fires, and how to drive it from state."
---

The `trigger` prop decides when the animation runs. There are three values.

## `hover` (default)

The animation runs while the pointer is over the icon's own box. It starts on `mouseenter` and stops on `mouseleave`.

```svelte
<Gear template="spin" />
<!-- the same as -->
<Gear template="spin" trigger="hover" />
```

The hover area is the icon's box, not the whole button or link around it. To animate when the surrounding button is hovered, see [Animate on Hover in Button](/fractalicons/animated/docs/19-guide-hover-button).

## `mount`

The animation runs once, as soon as the icon is rendered.

```svelte
<Heart template="jelly" trigger="mount" size={48} />
```

Combine it with `loop` for an animation that never stops. See [Autoplay and Looping](/fractalicons/animated/docs/22-guide-autoplay-loop).

## `controlled`

The animation follows the `active` prop. When `active` becomes `true` the animation starts. When it becomes `false` the animation stops, and the icon returns to its resting state.

```svelte
<script>
	import { ArrowRight } from '@fractaldesign/icons-animated/phosphor';

	let isOpen = $state(false);
</script>

<button onclick={() => (isOpen = !isOpen)}>
	{isOpen ? 'Close' : 'Open'}
	<ArrowRight template="draw" trigger="controlled" active={isOpen} />
</button>
```

Use this mode for toggles, accordions, drawers, status indicators and async states. Switching `trigger` away from `'controlled'` also stops a running animation, so it is safe to change the mode at runtime. See [Parent-Controlled Animation](/fractalicons/animated/docs/20-guide-controlled).

## Quick comparison

| Trigger | Starts when | Best for |
| --- | --- | --- |
| `hover` | The pointer enters the icon | Toolbars, icon buttons, list rows |
| `mount` | The icon is rendered | Entrances, first impressions, autoplay |
| `controlled` | `active` becomes `true` | Toggles, app state, async status |

## Reduced motion

With `trigger="mount"` or `"controlled"` the icon still obeys the system's reduced-motion setting. If the user has asked for less motion, the animation does not start and the icon stays in its resting state. See [Accessibility](/fractalicons/animated/docs/27-accessibility).

## Combining with `loop`

`loop` works with every trigger:

```svelte
<!-- Spins from the moment it is rendered, until removed -->
<Gear template="spin" trigger="mount" loop />

<!-- Spins only while loading is true -->
<Gear template="spin" trigger="controlled" active={isLoading} loop />
```
