---
title: Imperative Control
id: 17
group: api-reference
description: "Starting and stopping an animation from code: the AnimatedIcon methods, and the controlled and replay patterns that work with per-icon components."
---

Most cases need only `trigger`, `active` and `loop`. Use code to start an animation for a reason the props don't cover, such as after a request finishes or on a key press.

## Two ways to do it

### 1. `AnimatedIcon` methods

Bind to an `AnimatedIcon` and call its methods:

```svelte
<script>
	import { AnimatedIcon } from '@fractaldesign/icons-animated';

	let icon = $state();
</script>

<AnimatedIcon bind:this={icon} svg={mySvg} template="draw" trigger="controlled" />
<button onclick={() => icon.startAnimation()}>Play</button>
<button onclick={() => icon.stopAnimation()}>Reset</button>
```

- `startAnimation()` stops any running animation, then starts the current template.
- `stopAnimation()` cancels the animation and clears its styles. The icon returns to rest.

Both are safe to call repeatedly.

### 2. The per-icon components

The per-icon components, such as `Gear`, have the same two methods. Bind to the component and call them:

```svelte
<script>
	import { Gear } from '@fractaldesign/icons-animated/phosphor';

	let gear = $state();
</script>

<button onclick={() => gear.startAnimation()}>Play</button>
<Gear bind:this={gear} template="spin" trigger="controlled" />
```

If you only need to switch an animation on and off, drive it with props instead:

```svelte
<script>
	import { Gear } from '@fractaldesign/icons-animated/phosphor';

	let running = $state(false);
</script>

<button onclick={() => (running = !running)}>
	{running ? 'Stop' : 'Start'}
</button>
<Gear template="spin" trigger="controlled" active={running} loop />
```

To play a one-off animation again each time an event happens, remount the icon with `{#key}`. A mount animation plays each time the icon is created:

```svelte
<script>
	import { Check } from '@fractaldesign/icons-animated/phosphor';

	let saves = $state(0);
</script>

<button onclick={() => saves++}>Save</button>

{#if saves > 0}
	{#key saves}
		<Check template="stamp" trigger="mount" size={20} />
	{/key}
{/if}
```

## Use cases

### After an async step

```svelte
<script>
	import { Check } from '@fractaldesign/icons-animated/phosphor';

	let saved = $state(false);
	let done = $state(0);

	async function save() {
		saved = false;
		await api.save();
		saved = true;
		done++;
	}
</script>

<button onclick={save}>Save</button>

{#if saved}
	{#key done}
		<Check template="tada" trigger="mount" size={20} />
	{/key}
{/if}
```

`tada` repeats until the icon is removed. For a single play, use `pop` or `stamp` instead.

### On a key press

```svelte
<script>
	import { AnimatedIcon } from '@fractaldesign/icons-animated';

	let icon = $state();
</script>

<svelte:window onkeydown={(e) => e.key === 'r' && icon.startAnimation()} />
<AnimatedIcon bind:this={icon} svg={mySvg} template="draw" trigger="controlled" />
```

## Why use `trigger="controlled"`

With `trigger="hover"`, the mouse handlers run alongside your calls. A `mouseleave` can then stop an animation you have just started. Use `trigger="controlled"` when only your code should drive the icon.

## DOM element

`bind:this` gives you the component, not the DOM element. To reach the element, bind a wrapper:

```svelte
<script>
	let wrapper = $state();
</script>

<div bind:this={wrapper}>
	<Gear template="draw" />
</div>
```
