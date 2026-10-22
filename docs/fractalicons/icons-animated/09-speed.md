---
title: Speed
id: 9
group: customization
description: "The speed multiplier, what it scales, and how to offset the timing of several icons."
---

The `speed` prop multiplies how fast a template runs. The default is `1`.

```svelte
<Gear template="draw" speed={1} />    <!-- normal -->
<Gear template="draw" speed={2} />    <!-- twice as fast -->
<Gear template="draw" speed={0.5} />  <!-- twice as slow -->
```

## What it scales

For every animation a template creates, `speed` divides the duration and the delay. A template that runs for 900 ms with a 70 ms stagger between shapes runs for 450 ms with a 35 ms stagger at `speed={2}`. The animation looks the same, only faster.

Looping animations are scaled too, so a `loop` at `speed={2}` cycles twice as often.

## Sensible ranges

| `speed` | Feel | Good for |
| --- | --- | --- |
| `0.25` to `0.5` | Slow and deliberate | Hero entrances, celebrations |
| `1` | The template's own pace | Most UI |
| `2` | Quick | Buttons, toolbars, dense lists |
| `3` to `5` | Urgent | Attention, short status blips |

Above about `10` the animation is effectively instant.

## Offsetting several icons

`speed` changes one icon's pace. It cannot delay one icon relative to another. CSS `animation-delay` does not work either, because the animations are Web Animations, not CSS animations.

To start icons one after another, drive each one with `trigger="controlled"` and turn `active` on in sequence:

```svelte
<script>
	import { onMount } from 'svelte';
	import { Dot } from '@fractaldesign/icons-animated/phosphor';

	const DOTS = [0, 1, 2];
	let on = $state([false, false, false]);

	onMount(() => {
		const timers = DOTS.map((i) => setTimeout(() => (on[i] = true), i * 150));
		return () => timers.forEach(clearTimeout);
	});
</script>

{#each DOTS as i (i)}
	<Dot template="pop" trigger="controlled" active={on[i]} loop size={12} />
{/each}
```

Each dot starts 150 ms after the one before it.

## Speed and loop

Pairing `speed` with `loop` sets how fast a repeating animation cycles:

```svelte
<Gear template="spin" trigger="mount" loop speed={0.5} />  <!-- slow, ambient -->
<Gear template="spin" trigger="mount" loop speed={1} />    <!-- normal -->
<Gear template="spin" trigger="mount" loop speed={3} />    <!-- fast, urgent -->
```