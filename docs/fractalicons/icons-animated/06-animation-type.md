---
title: Animation Type
id: 6
group: customization
description: "Choosing one of the 22 templates by the feel you want, and by whether the icon is drawn with strokes or fills."
---

The `template` prop picks the animation. Each template works on the shapes inside the icon: `path`, `circle`, `line`, `polyline`, `polygon`, `ellipse` and `rect`. A single template therefore animates any icon in the package, with no per-icon setup.

## Pick by feel

| Feel | Templates |
| --- | --- |
| **Drawn on** (the shapes are revealed) | `draw`, `trace`, `native-draw`, `wipe`, `rise`, `iris`, `split` |
| **Shapes arrive** (each shape enters on its own) | `cascade`, `pop`, `orbit`, `assemble`, `drop`, `stamp`, `flip` |
| **Whole icon moves** | `spin`, `jelly`, `swing`, `tada`, `glitch` |
| **Continuous** (repeats until stopped) | `wave`, `boil`, `march`, `tada` |

`tada`, `wave`, `march` and `boil` repeat on their own. The other templates play once unless you set `loop`. See [Loop](/fractalicons/animated/docs/12-loop).

The [Templates Catalog](/fractalicons/animated/docs/16-templates-catalog) lists every template with its timing, and the [Animated icons](/fractalicons/animated) page on the Fractaldesign site shows each one running.

## Strokes and fills

Four templates animate a stroke: `draw`, `trace`, `march` and `native-draw`. They need an icon that is drawn with strokes. Icons drawn as filled shapes have nothing to draw.

| If the icon is | Good choices | Notes |
| --- | --- | --- |
| Stroked (Phosphor `regular` and `light`, Flowbite and Heroicons `outline`, Ionicons `outline`) | `draw`, `trace`, `native-draw`, `march`, plus anything else | All 22 templates work. |
| Filled (Phosphor `fill`, Flowbite and Heroicons `solid`, Ionicons `filled`, and Remix) | `pop`, `cascade`, `spin`, `jelly`, `tada`, `drop`, `stamp`, `wipe`, `rise` | `draw` and `trace` reveal the icon with a wipe. `march` and `native-draw` show nothing. |

Remix icons, both `line` and `fill`, are drawn as filled shapes. So the line weight of a Remix icon does not respond to the stroke templates. See [Icon Type](/fractalicons/animated/docs/07-icon-type).

To check at runtime whether a template will show anything on a given SVG element, call `supports(id, svg)`. See [Core Exports and Types](/fractalicons/animated/docs/18-core-exports-and-types).

## Combining several icons

When several icons animate together, such as a toolbar, use a template that suits each icon and offset their timing yourself. Templates like `cascade` and `wave` stagger the shapes inside one icon, but they do not stagger separate icons. See [Speed](/fractalicons/animated/docs/09-speed) for offsetting icons.
