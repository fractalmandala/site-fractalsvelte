---
title: Troubleshooting and FAQs
id: 29
group: others
description: "Common problems: an icon that does not animate, the wrong shape or size, import errors, controls that do not reach the icon, and loops that do not stop."
---

Most problems come from a few causes. Work through these in order.

## The icon does not animate on hover

**Cause 1: `trigger` is not `hover`.** The default is `hover`. With `trigger="controlled"` the icon animates only when `active` is `true`. With `trigger="mount"` it animates once, when it is rendered.

```svelte
<!-- nothing happens on hover -->
<Gear trigger="controlled" active={false} />

<!-- animates on hover -->
<Gear />
```

**Cause 2: the pointer never reaches the icon.** An element above it, or `pointer-events: none` on a parent, stops the hover. Open the browser's developer tools and check which element is under the pointer.

**Cause 3: reduced motion is on.** The operating system has asked for less motion, so the package does not start the animation. See [Accessibility](/fractalicons/animated/docs/27-accessibility).

**Cause 4: the template has nothing to show on this icon.** `march` and `native-draw` do nothing on a fill-only icon. `draw` and `trace` show a wipe on one. See [Templates Catalog](/fractalicons/animated/docs/16-templates-catalog). Check with `supports(id, svg)`.

## The animation runs but the icon looks wrong

**Cause: the viewBox does not match the artwork.** An `AnimatedIcon` given an `svg` string uses `0 0 256 256` unless you pass `viewBox`. Pass the viewBox of your artwork:

```svelte
<AnimatedIcon svg={mySvg} viewBox="0 0 24 24" />
```

Icons from the sets, and `icon` objects from `@fractaldesign/icons`, carry their own viewBox. You don't need to set it.

## An import fails

**Symptom:** `Failed to resolve import` or `does not provide an export named …`.

- **Use the subpath.** `import { Gear } from '@fractaldesign/icons-animated'` will not work. The root has no icons. Use `/phosphor`, `/remix`, `/flowbite`, `/hero` or `/ion`.
- **Check the name.** Names are case-sensitive: `Gear`, not `gear`.
- **Check the set.** Not every icon is in every set. Search the set's `index.ts` or the [Icon Type](/fractalicons/animated/docs/07-icon-type) list.

## `startAnimation` is not a function

**Cause:** `bind:this` was given to something other than the icon component, such as a wrapper `<div>` or a DOM element. The methods exist on the component instance only.

```svelte
<Gear bind:this={gear} trigger="controlled" />
<button onclick={() => gear.startAnimation()}>Play</button>
```

If you need only an on/off switch, use `trigger="controlled"` with `active`. See [Imperative Control](/fractalicons/animated/docs/17-imperative-control).

## A loop does not stop

**Cause 1: the trigger is `hover` or `mount`.** Those triggers don't read `active`. Switch to `trigger="controlled"`:

```svelte
<Gear trigger="controlled" active={isLoading} loop />
```

**Cause 2: the template repeats by itself.** `tada`, `wave`, `march` and `boil` repeat without `loop`. To stop them, use `trigger="controlled"`, or choose another template. See [Loop](/fractalicons/animated/docs/12-loop).

## `animation-delay` has no effect

**Cause:** the package uses the Web Animations API, not CSS animations. CSS `animation-delay` does not change them. To start icons one after another, use `trigger="controlled"` and turn `active` on with a timer. See [Speed](/fractalicons/animated/docs/09-speed#offsetting-several-icons).

## Colour does not change

**Cause 1:** the `color` prop, or the `color` of a parent, is not applied. Check the computed `color` in the developer tools.

**Cause 2:** the icon's artwork uses a fixed colour rather than `currentColor`. Colours in the source are normalised to `currentColor` for the common black values only. An icon with another hard-coded colour keeps it.

## The bundle is bigger than expected

Import from the set's subpath, not the root, and import only the icons you use. See [Tree Shaking](/fractalicons/animated/docs/24-tree-shaking).

## A type does not check

**Cause:** a `variant` that the set does not have, or a prop that `AnimatedIcon` does not take, is a compile error. Check the spelling of the variant against the [Icon Type](/fractalicons/animated/docs/07-icon-type) list. See [TypeScript](/fractalicons/animated/docs/28-typescript).

## Svelte 4 or 3

The package needs Svelte 5. It uses `$props()`, `$state`, `$derived` and `$effect`, which do not exist in Svelte 4 or 3. See [Installation](/fractalicons/animated/docs/02-installation).

## My change to a generated file disappeared

**Cause:** `pnpm generate` rebuilds every file in `src/lib/<set>/`. Copy the icon into your own project and change the copy. See [Custom SVG Icons](/fractalicons/animated/docs/21-guide-custom-svg).

## Where to get help

- Read [How It Works](/fractalicons/animated/docs/23-how-it-works) for the engine's model.
- Check the [Templates Catalog](/fractalicons/animated/docs/16-templates-catalog) for the template you want.
- File an issue at [fractalmandala/fractalicons](https://github.com/fractalmandala/fractalicons/issues), with a minimal example.
