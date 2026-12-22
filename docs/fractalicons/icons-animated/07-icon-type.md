---
title: Icon Type
id: 7
group: customization
description: "The variants of each set (regular, light, fill, line, outline, solid, filled), what each one is drawn with, and the set defaults."
---

Two things choose an icon: its **set** (which import path) and its **variant** (which cut of the design). The variant decides whether the icon is drawn with strokes or with fills, and that matters for the animation. See [Animation Type](/fractalicons/animated/docs/06-animation-type).

## Sets and variants

| Import | Icons | Variants (default first) | Drawn with |
| --- | --- | --- | --- |
| `/phosphor` | 1,512 | `regular`, `light`, `fill` | `regular` and `light`: strokes. `fill`: fills. |
| `/remix` | 1,437 | `line`, `fill` | Both: filled shapes. |
| `/flowbite` | 444 | `outline`, `solid` | `outline`: strokes. `solid`: fills. |
| `/hero` | 324 | `outline`, `solid` | `outline`: strokes. `solid`: fills. |
| `/ion` | 515 | `outline`, `filled` | `outline`: strokes. `filled`: mostly fills, with a few strokes. |

An icon that a set has in only one variant uses that variant. Pass the name in `variant`:

```svelte
<script>
	import { Heart } from '@fractaldesign/icons-animated/phosphor';
	import { Home } from '@fractaldesign/icons-animated/remix';
</script>

<!-- Phosphor: regular (default), light, fill -->
<Heart variant="regular" template="draw" />
<Heart variant="light" template="draw" />
<Heart variant="fill" template="jelly" />

<!-- Remix: line (default), fill -->
<Home variant="line" template="pop" />
<Home variant="fill" template="jelly" />
```

## Choosing a variant

- **Phosphor `light`** uses a 12-unit stroke, where `regular` uses 16. Use it when the icon should look lighter at the same size.
- **Solid and filled variants** have more visual weight. Use them when an icon needs to stand out at a small size.
- **Remix `line`** looks like an outline but is drawn with filled shapes. It suits the fill templates, not `draw`.

## Using two sets with the same name

Several sets have icons with the same name, such as `Heart`. Import under an alias:

```svelte
<script>
	import { Heart as PhosphorHeart } from '@fractaldesign/icons-animated/phosphor';
	import { Heart as RemixHeart } from '@fractaldesign/icons-animated/remix';
</script>

<PhosphorHeart template="draw" />
<RemixHeart template="jelly" />
```
