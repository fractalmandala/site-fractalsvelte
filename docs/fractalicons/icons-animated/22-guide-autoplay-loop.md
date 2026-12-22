---
title: Autoplay and Looping
id: 22
group: guides-and-advanced
description: "Loading indicators and ambient motion with trigger=mount and loop, and how to stop them."
---

`trigger="mount"` starts the animation when the icon is rendered. `loop` repeats it forever. Together they make motion that runs without any interaction. The usual case is a loading indicator.

## The minimum

```svelte
<Gear template="spin" trigger="mount" loop />
```

The gear starts turning when it renders and keeps turning until it is removed from the page. No JavaScript, no timers, and no cleanup: when the icon leaves the DOM, its animations go with it.

## Choosing a template

Some templates look right when they repeat, and some don't. See [Loop](/fractalicons/animated/docs/12-loop). As a rule:

| You want | Use |
| --- | --- |
| A classic loading spinner | `spin` |
| A typing or thinking indicator | `wave` |
| An activity or progress line | `march` (on a stroked icon) |
| Ambient, breathing motion | `boil` |
| A pulsing status | `jelly` |
| A status or debug signal | `glitch` |

`wave`, `boil`, `march` and `tada` repeat without `loop`. Adding `loop` to them changes nothing.

## Speed and ambient motion

The default `speed={1}` suits short, decisive interfaces. For background loading, slow the animation down:

```svelte
<Gear template="spin" trigger="mount" loop speed={0.5} />
```

Half speed reads as calmer. For a louder, faster loader:

```svelte
<Gear template="spin" trigger="mount" loop speed={2.5} />
```

See [Speed](/fractalicons/animated/docs/09-speed).

## Several loading indicators

Each icon starts on its own. To start several icons one after another, see [Speed](/fractalicons/animated/docs/09-speed#offsetting-several-icons).

## Stopping the loop

`trigger="mount"` plus `loop` runs until the icon is removed. To stop it on demand, switch to `trigger="controlled"` and bind `active`:

```svelte
<script>
	import { Gear } from '@fractaldesign/icons-animated/phosphor';

	let isLoading = $state(true);
</script>

<Gear template="spin" trigger="controlled" active={isLoading} loop />

{#if !isLoading}Done{/if}
```

When `isLoading` becomes `false`, the animation stops and the icon returns to rest. See [Parent-Controlled Animation](/fractalicons/animated/docs/20-guide-controlled).

## Accessibility

A loading indicator should say that something is loading. Give it a `label`, and put it in a live region so that screen readers announce it:

```svelte
<div role="status" aria-live="polite">
	<Gear template="spin" trigger="mount" loop label="Loading" />
	Loading…
</div>
```

A purely decorative icon needs no label. It is hidden from assistive technology by default:

```svelte
<Gear template="spin" trigger="mount" loop />
```

## Motion sensitivity

Repeating motion can make some people unwell. Keep these in mind:

- Give every loop a way to stop, such as `trigger="controlled"` with a state value.
- Respect `prefers-reduced-motion`. The package already does this: when the user has asked for less motion, the animation doesn't start.
- Keep looping icons small. A small corner spinner is easier on people than a large pulsing background.
