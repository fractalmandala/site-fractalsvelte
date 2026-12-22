---
title: Animate on Hover in Button
id: 19
group: guides-and-advanced
description: "Make hovering the whole button, not just the icon, drive the animation, using trigger=controlled and active."
---

The default `trigger="hover"` starts only when the pointer enters the icon's own box. Inside a button, the clickable area is usually larger than the icon. You normally want the button's hover to drive the icon.

## The pattern

Use `trigger="controlled"` and bind `active` to the button's state:

```svelte
<script>
	import { Gear } from '@fractaldesign/icons-animated/phosphor';

	let hovered = $state(false);
</script>

<button
	type="button"
	onmouseenter={() => (hovered = true)}
	onmouseleave={() => (hovered = false)}
	onfocus={() => (hovered = true)}
	onblur={() => (hovered = false)}
>
	<Gear template="spin" trigger="controlled" active={hovered} size={20} />
	Settings
</button>
```

Hovering anywhere on the button, including the label, turns the gear. Focusing the button with the keyboard does the same.

## Keeping hover and focus apart

If you want hover and focus to be separate signals, use two booleans:

```svelte
<script>
	import { Gear } from '@fractaldesign/icons-animated/phosphor';

	let hovered = $state(false);
	let focused = $state(false);
</script>

<button
	onmouseenter={() => (hovered = true)}
	onmouseleave={() => (hovered = false)}
	onfocus={() => (focused = true)}
	onblur={() => (focused = false)}
>
	<Gear template="spin" trigger="controlled" active={hovered || focused} size={20} />
	Settings
</button>
```

## A reusable button

If you use this in several places, put it in a component:

```svelte
<!-- HoverButton.svelte -->
<script lang="ts">
	import type { Component, Snippet } from 'svelte';

	let {
		icon,
		children,
		template = 'spin',
		...rest
	}: {
		icon: Component<any>;
		template?: string;
		children: Snippet;
	} = $props();

	let hovered = $state(false);
	const Icon = $derived(icon);
</script>

<button
	{...rest}
	onmouseenter={() => (hovered = true)}
	onmouseleave={() => (hovered = false)}
	onfocus={() => (hovered = true)}
	onblur={() => (hovered = false)}
>
	<Icon {template} trigger="controlled" active={hovered} size={20} />
	{@render children()}
</button>
```

```svelte
<script>
	import HoverButton from './HoverButton.svelte';
	import { Gear, Heart } from '@fractaldesign/icons-animated/phosphor';
</script>

<HoverButton icon={Gear} template="spin">Settings</HoverButton>
<HoverButton icon={Heart} template="jelly">Like</HoverButton>
```

## Press as well as hover

To animate on press too, add a `pressed` state:

```svelte
<script>
	import { Gear } from '@fractaldesign/icons-animated/phosphor';

	let hovered = $state(false);
	let pressed = $state(false);
</script>

<button
	onmouseenter={() => (hovered = true)}
	onmouseleave={() => {
		hovered = false;
		pressed = false;
	}}
	onpointerdown={() => (pressed = true)}
	onpointerup={() => (pressed = false)}
>
	<Gear template="spin" trigger="controlled" active={hovered || pressed} size={20} />
	Settings
</button>
```

For a one-off animation on click, use a separate icon with a different template, such as `pop`, and turn it on for a moment. See [Parent-Controlled Animation](/fractalicons/animated/docs/20-guide-controlled).
