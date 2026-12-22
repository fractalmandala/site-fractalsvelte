---
title: Core Exports and Types
id: 18
group: api-reference
description: "Everything exported from the package root: AnimatedIcon, the template list and lookup, clearProps, supports, the per-set support data, and the types."
---

Everything below comes from the package root, `@fractaldesign/icons-animated`. The per-set icons come from the subpaths, which are listed at the end.

## Component

```ts
import { AnimatedIcon } from '@fractaldesign/icons-animated';
```

The shared engine. See [AnimatedIcon](/fractalicons/animated/docs/14-animated-icon).

## Templates

```ts
import { TEMPLATES, TEMPLATE_IDS, getTemplate } from '@fractaldesign/icons-animated';
```

### `TEMPLATES: IconTemplate[]`

The 22 template records, in the package's order:

```ts
interface IconTemplate {
	id: string;
	label: string;
	/** 'line' needs a stroke; 'fill' suits solid shapes. Omitted means either. */
	for?: 'line' | 'fill';
	run: (svg: SVGSVGElement) => Animation[];
}
```

### `TEMPLATE_IDS: string[]`

The `id` of every template, in the same order as `TEMPLATES`. The type is `string[]`, not a union of literal ids.

### `getTemplate(id: string): IconTemplate`

Returns the template with that `id`. An unknown `id` returns the first template, `draw`, rather than `undefined`.

```ts
const t = getTemplate('spin');
const animations = t.run(svgElement); // Animation[]
```

Use this to run a template yourself, for example on an SVG outside the component. Keep the returned `Animation`s and cancel them when you are done.

## Reset

```ts
import { clearProps } from '@fractaldesign/icons-animated';
```

`clearProps(svg: SVGSVGElement): void` removes the inline styles a template sets: `stroke-dasharray`, `stroke-dashoffset`, `opacity`, `transform`, `transform-box`, `transform-origin`, `fill`, `fill-opacity` and `clip-path`. It also removes the `pathLength` attribute and any wrapper groups the template added. The component calls it from `stopAnimation()`.

## Support

```ts
import { supports } from '@fractaldesign/icons-animated';
```

### `supports(id: string, svg: SVGSVGElement): boolean`

`true` when the template would show something on this SVG. The four stroke templates (`draw`, `trace`, `march`, `native-draw`) return `false` on an icon with no stroked shape. The others always return `true`.

Note that `draw` and `trace` still play on such an icon, as a `wipe`.

### Per-set support data

The package also ships a table of which templates work on each family of `@fractaldesign/icons`:

```ts
import {
	SUPPORT,
	SUPPORT_TEMPLATES,
	supportedTemplates,
	templateSupport
} from '@fractaldesign/icons-animated';

supportedTemplates('phosphor');        // the templates to offer for that family
templateSupport('phosphorfill', 'draw'); // 'ok' | 'tune' | 'partial' | 'none' | 'own' | 'unknown'
```

- `SUPPORT` is the record keyed by family id, with the family's name, drawing style (`stroke`, `fill` or `mixed`), grid size and notes.
- `SUPPORT_TEMPLATES` is the list of all template ids.
- `supportedTemplates(family)` returns the templates that work on a family, in package order. It returns an empty list for an unknown family, or for one that animates itself (`materialanim`).
- `templateSupport(family, id)` returns how a template does on a family.

Family ids are the ones used by `@fractaldesign/icons`, such as `phosphor`, `phosphorfill`, `remix`, `remixfill`, `flowbite`, `heroicons` and `ionicons`.

## Types

```ts
import type {
	AnimatedIconProps,
	AnimatedIconData,
	IconTemplate,
	FamilySupport
} from '@fractaldesign/icons-animated';
```

- `AnimatedIconProps`: the props of `AnimatedIcon`.
- `AnimatedIconData`: `{ body: string; viewBox: string; name?: string }`. An icon from `@fractaldesign/icons` has this shape, so it can be passed to `icon` without an import.
- `IconTemplate`: a template record, as above.
- `FamilySupport`: a record of `SUPPORT`.

## Entry point map

| Import | Contains |
| --- | --- |
| `@fractaldesign/icons-animated` | `AnimatedIcon`, the templates, `clearProps`, `supports`, the support data, and types. No icons. |
| `@fractaldesign/icons-animated/phosphor` | 1,512 Phosphor icon components |
| `@fractaldesign/icons-animated/remix` | 1,437 Remix icon components |
| `@fractaldesign/icons-animated/flowbite` | 444 Flowbite icon components |
| `@fractaldesign/icons-animated/hero` | 324 Heroicons components |
| `@fractaldesign/icons-animated/ion` | 515 Ionicons components |
