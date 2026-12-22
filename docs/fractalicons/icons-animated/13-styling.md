---
title: Styling
id: 13
group: customization
description: "currentColor and the color prop, the class prop, which element each prop reaches, and styling the inner SVG."
---

Icons draw with `currentColor`, so they take the text colour of their surroundings. You can also set the colour directly.

## Colour

```svelte
<!-- the color prop: any CSS colour, including variables -->
<Heart color="tomato" />
<Heart color="var(--brand-primary)" />
<Heart color={isFavorite ? 'var(--text-primary)' : 'var(--text-secondary)'} />

<!-- inherited from the parent -->
<button style="color: var(--brand-primary);">
	<Gear size={20} />
	Settings
</button>
```

`color` sets an inline `color` style on the wrapper. Without it, the icon follows the surrounding text.

## Where props go

- `class`, `style`, `color`, `label` and the `aria-*` attributes apply to the wrapper `<div class="animated-icon">`.
- Event handlers, such as `onclick`, are attached to the wrapper too.
- The animation props (`template`, `trigger`, `active`, `loop`, `speed`, `easing`, `size`, `variant`) are read by the icon and do not reach the DOM.

```svelte
<Gear class="toolbar-icon" onclick={open} style="margin: 4px;" />
```

## Classes

Use `class` to size the icon, to add hover or focus states from the parent, or to target it in tests. See [Size](/fractalicons/animated/docs/11-size) for sizing.

```svelte
<button class="btn">
	<Gear class="btn-icon" template="spin" />
	Settings
</button>

<style>
	:global(.btn-icon) {
		transition: transform 120ms ease-out;
	}
	.btn:hover :global(.btn-icon) {
		transform: translateY(-1px);
	}
</style>
```

The class is set on the icon's own wrapper, which is a child component, so the style needs `:global`.

The icon's own animation runs on the icon's own hover. The button's hover style runs on the button. They don't interfere.

## Targeting the inner SVG

The inner `<svg>` has `overflow: visible` and `display: block`. To style it from the outside, use `:global`:

```css
:global(.animated-icon > svg) {
	filter: drop-shadow(0 1px 2px rgb(0 0 0 / 0.1));
}
```

## Themes

Because the colour comes from `currentColor`, switching themes needs no icon changes:

```css
:root {
	--icon-color: #111;
}
:root[data-theme='dark'] {
	--icon-color: #f5f5f5;
}
```

```svelte
<div style="color: var(--icon-color);">
	<Heart />
</div>
```

## Inline use

To place an icon's artwork in a CSS `mask-image` or position it absolutely, use `AnimatedIcon` with an `svg` string instead of the wrapper. See [Custom SVG Icons](/fractalicons/animated/docs/21-guide-custom-svg).
