---
title: Size
id: 11
group: customization
description: "The size prop, the viewBox each set is drawn on, and how to size icons with CSS."
---

The `size` prop sets the rendered width and height in pixels. The default is `24`.

```svelte
<Gear size={16} />
<Gear size={24} />
<Gear size={32} />
<Gear size={48} />
```

`size` sets the `width` and `height` attributes of the inner `<svg>`.

## Coordinate space

Each icon keeps the coordinate space of its source set. The `viewBox` is set per icon:

| Set | `viewBox` |
| --- | --- |
| Phosphor | `0 0 256 256` |
| Remix | `0 0 24 24` |
| Flowbite | `0 0 24 24` |
| Heroicons | `0 0 24 24` |
| Ionicons | `0 0 512 512` (one icon is `0 0 16 16`) |

You don't need to set it. The `size` prop only changes the rendered size, and the `viewBox` maps the icon onto it.

Templates measure their movement in units of the icon's own viewBox, so `wave`, `boil`, `march` and `assemble` look the same at any size. `drop` falls a fixed distance, so it is a larger move on the 24-unit sets.

## Sizing with CSS

To size icons from CSS, target the `<svg>` inside the wrapper. CSS overrides the `width` and `height` attributes that `size` sets:

```svelte
<Gear class="icon-lg" />

<style>
	:global(.icon-lg > svg) {
		width: 2rem;
		height: 2rem;
	}
</style>
```

Setting `width` on the wrapper alone does not resize the icon. The `<svg>` keeps its own size.

## Fluid sizing

To fill a container, size the wrapper and the `<svg>` together:

```svelte
<div class="slot">
	<Gear class="fill" />
</div>

<style>
	.slot {
		width: 4rem;
		height: 4rem;
	}
	:global(.fill),
	:global(.fill > svg) {
		width: 100%;
		height: 100%;
	}
</style>
```

## Common sizes

| px | Typical use |
| --- | --- |
| 12 to 16 | Inline with text, table cells, dense lists |
| 20 to 24 | Buttons, navigation, toolbars (the default is 24) |
| 32 to 48 | Section headers, empty states, feature cards |
| 64 to 96 | Hero and splash moments |
