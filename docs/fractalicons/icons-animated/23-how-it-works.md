---
title: How It Works
id: 23
group: guides-and-advanced
description: "The template model: what run() does, how the component drives it, and why there is no animation library."
---

Three parts make up the package:

1. **`AnimatedIcon.svelte`**: the component. It renders the SVG and handles the triggers.
2. **`templates.svelte.ts`**: the 22 templates. Each is a short function that starts Web Animations on the SVG.
3. **The per-icon components** (`Gear.svelte`, `Heart.svelte`, …): each holds the artwork for its variants and passes everything else to `AnimatedIcon`.

There is no animation library. Everything runs on the browser's [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API), through `Element.animate()`.

## Why WAAPI

`element.animate(keyframes, options)` returns an `Animation` object that you can pause, cancel, reverse and retime. Compared with a JavaScript animation library:

- **Nothing extra to install or version.**
- **Compositor-friendly.** Transforms and opacity can run off the main thread.
- **Standard control.** Every template's result is an ordinary `Animation`.
- **Works with CSS.** Icons can sit next to CSS-driven UI without conflict.

The trade-off is that there is no tween DSL. Each template writes its keyframes out. Each is about ten lines.

## The template model

A template is a record:

```ts
interface IconTemplate {
	id: string;
	label: string;
	for?: 'line' | 'fill';
	run: (svg: SVGSVGElement) => Animation[];
}
```

- `id`: what you pass to `template`.
- `label`: a readable name.
- `for`: an optional hint: `'line'` for strokes, `'fill'` for solid shapes, or omitted.
- `run(svg)`: starts the animation and returns the `Animation` objects it created.

The component calls `run` from `startAnimation()`, keeps the returned animations, and cancels them when it stops.

## What a template looks like

`draw` strokes each path on, as if with a pen:

```ts
{
	id: 'draw',
	label: 'Draw on',
	for: 'line',
	run: (svg) => {
		if (!hasStroke(svg)) return wipe.run(svg); // no stroke: reveal instead
		const out: Animation[] = [];
		shapes(svg).forEach((el, i) => {
			el.setAttribute('pathLength', '1');
			el.style.strokeDasharray = '1';
			el.style.strokeDashoffset = '1';
			out.push(el.animate(
				[{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
				{ duration: 900, delay: i * 70, easing: 'ease-in-out', fill: 'forwards' }
			));
		});
		return out;
	}
}
```

1. Find every shape in the SVG.
2. Set `pathLength` to `1`, so the dash values are in fractions of the path.
3. Start the dash fully hidden.
4. Animate the dash offset to zero, staggering each shape by its index.
5. Return the animations, so the caller can cancel them.

## Why one template works on any icon

Templates act on the shapes and the `<svg>` element, not on named parts of an icon. Distances are written for a 256-unit grid and scaled by the icon's own viewBox, so the same template works on Phosphor's 256 grid, on the 24 grid of Remix and Heroicons, and on Ionicons' 512 grid.

Some templates need a stroke, and some need a fill. See [Animation Type](/fractalicons/animated/docs/06-animation-type).

Where a template changes a shape's own `transform` or `opacity`, the shape is first wrapped in a `<g>`, and the group is animated. The shape's own attributes are left alone. `clearProps` removes the wrappers when the animation stops.

## The component

`AnimatedIcon.svelte`:

1. Renders an `<svg>` with the `viewBox` it was given, and inserts the artwork with `{@html}`.
2. Binds that `<svg>` to a state variable, so the templates can reach it.
3. On `mouseenter` and `mouseleave`, starts and stops the animation when `trigger="hover"`.
4. With `trigger="mount"`, starts the animation in an `$effect`.
5. With `trigger="controlled"`, starts and stops the animation from `active` in an `$effect`. The effect's cleanup stops any running animation, so changing `trigger` or unmounting cancels it.
6. Does nothing when the user has asked for reduced motion.

The `loop`, `speed` and `easing` props are applied after the template runs, by changing the timing of each animation. The templates do not need to know about them.

## Adding a template

Add a record to `TEMPLATES`:

```ts
{
	id: 'wiggle',
	label: 'Wiggle',
	run: (svg) => {
		svg.style.transformOrigin = 'center';
		return [svg.animate(
			[{ transform: 'rotate(0)' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(0)' }],
			{ duration: 600, easing: 'ease-in-out' }
		)];
	}
}
```

A template added in this way is available to every icon. This is for a change to the package itself. For your own motion, call `getTemplate(...).run()` on your SVG, or write a template in your app. See [Core Exports and Types](/fractalicons/animated/docs/18-core-exports-and-types).

## Why `templates.svelte.ts`

The `.svelte.ts` extension lets a file use Svelte runes. The current templates are plain code. The extension leaves room for runes without a rename later.
