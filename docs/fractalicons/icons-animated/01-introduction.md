---
title: Introduction
id: 1
group: getting started
description: "What @fractaldesign/icons-animated is, and its core ideas: one component per icon, one subpath per set, Svelte 5, and the Web Animations API."
---

`@fractaldesign/icons-animated` is a set of animated icons for Svelte 5. It holds 4,232 icons from five open-source icon sets. Each icon is a Svelte component, and each one is animated by one of 22 templates.

- **Five sets, 4,232 icons.** Phosphor (1,512), Remix (1,437), Flowbite (444), Heroicons (324) and Ionicons (515). Most sets have two variants: an outline or line weight and a solid or filled one.
- **22 templates.** `draw`, `spin`, `jelly`, `cascade`, `pop`, `orbit`, `tada`, `wave`, `glitch`, and more. A template works on any icon, because it animates the shapes inside the SVG rather than a script written for each icon.
- **One shared engine.** `AnimatedIcon` is the component every icon is built on. You can also give it your own SVG, or an icon from `@fractaldesign/icons`.

## 1. One component per icon

Each icon is its own file. `import { Heart } from '@fractaldesign/icons-animated/phosphor'` loads `Heart.svelte` and the shared engine. The icons you don't import stay out of your bundle.

## 2. One subpath per set

Each set has its own entry point, so importing from `/phosphor` never loads Remix, Flowbite, Heroicons or Ionicons. See [Installation](/fractalicons/animated/docs/02-installation) for the full list.

## 3. Built for Svelte 5

Props use `$props()`, and state uses `$state`, `$derived` and `$effect`. The peer dependency is `svelte` `^5.0.0`.

## 4. The Web Animations API

Each template is a few `element.animate()` calls. There is no animation library to install, and the animations can be cancelled, reversed or scrubbed through the standard `Animation` interface.

## A short example

```svelte
<script lang="ts">
	import { Heart, Gear } from '@fractaldesign/icons-animated/phosphor';
</script>

<Heart template="jelly" trigger="mount" size={32} variant="fill" />
<Gear template="spin" />
```

The heart wobbles once when it mounts. The gear spins when you hover over it.