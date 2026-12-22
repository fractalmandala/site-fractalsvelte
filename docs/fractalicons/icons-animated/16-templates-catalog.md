---
title: Templates Catalog
id: 16
group: api-reference
description: "All 22 template ids with what each one does, how long it runs, whether it repeats by itself, and which icons it suits."
---

The complete list of `template` ids. Each one is in `TEMPLATES` in the package root, and you pass its `id` to the `template` prop.

For a live preview of each template, see the [Animated icons](/fractalicons/animated) page on the Fractaldesign site.

## The list

Timings are for one play at `speed={1}`. "Repeats" means the template repeats without `loop`.

| id | Label | What it does | Time | Repeats | Stroke or fill |
| --- | --- | --- | --- | --- | --- |
| `draw` | Draw on | Strokes draw on one after another, 70 ms apart. A fill-only icon is revealed with `wipe`. | 900 ms | no | needs strokes |
| `trace` | Trace | Strokes draw on in turn, about 300 ms each, up to about 1.5 s in all. A fill-only icon is revealed with `wipe`. | up to 1.5 s | no | needs strokes |
| `native-draw` | Native draw | Strokes draw using their real length. Does nothing on a fill-only icon. | 1.2 s | no | needs strokes |
| `march` | March (loop) | Dashes run along the strokes. Does nothing on a fill-only icon. | 600 ms cycle | yes | needs strokes |
| `cascade` | Cascade | Each shape grows from 40% and fades in, 60 ms apart. | 450 ms | no | any |
| `pop` | Pop | Each shape grows past full size and settles, 60 ms apart. | 600 ms | no | any |
| `orbit` | Orbit | Each shape turns in from -120° and fades in, 50 ms apart. | 700 ms | no | any |
| `assemble` | Assemble | Each shape slides in from around the icon, 50 ms apart. | 600 ms | no | any |
| `wave` | Wave (loop) | Each shape hops up in turn, 90 ms apart. | 1.2 s cycle | yes | any |
| `boil` | Boil (loop) | Each shape jiggles, at a slightly different rate. | 360 to 510 ms cycle | yes | any |
| `spin` | Spin | The whole icon turns one full turn. | 900 ms | no | any |
| `jelly` | Jelly | The whole icon squashes and stretches. | 700 ms | no | any |
| `tada` | Tada (loop) | The whole icon scales up and wobbles about 3°. | 2 s cycle | yes | any |
| `swing` | Swing | The whole icon swings from its top edge and settles. | 1 s | no | any |
| `flip` | Flip | The whole icon turns in on the Y axis, starting edge-on. | 600 ms | no | any |
| `glitch` | Glitch | Stepped jitter and flicker. | 500 ms | no | any |
| `wipe` | Wipe | The icon is revealed from left to right. | 700 ms | no | any |
| `rise` | Rise | The icon is revealed from bottom to top. | 700 ms | no | any |
| `iris` | Iris | The icon is revealed by a circle growing from the centre. | 600 ms | no | any |
| `split` | Split | The icon is revealed from the centre line outwards. | 600 ms | no | any |
| `drop` | Drop | The icon falls and bounces when it lands. | 850 ms | no | any |
| `stamp` | Stamp | The icon slams in from 160% and settles, fading in. | 450 ms | no | any |

"Any" means the template works on both stroked and filled icons. The stroke templates are `draw`, `trace`, `march` and `native-draw`.

## Which sets suit which templates

| Set and variant | Drawn with | Stroke templates |
| --- | --- | --- |
| Phosphor `regular`, `light` | strokes | all work |
| Flowbite `outline`, Heroicons `outline`, Ionicons `outline` | strokes | all work |
| Phosphor `fill`, Flowbite `solid`, Heroicons `solid` | fills | `draw` and `trace` reveal with `wipe`. `march` and `native-draw` do nothing. |
| Remix `line`, `fill` | fills | as above |
| Ionicons `filled` | mostly fills, with a few strokes | Only the stroked icons animate with the stroke templates. The rest fall back as above. |

The set defaults are Phosphor `regular`, Remix `line`, Flowbite `outline`, Heroicons `outline` and Ionicons `outline`.

To check a particular icon at runtime, call `supports(id, svg)` with the icon's `<svg>` element. It returns `false` when the template would show nothing.

## The `for` field

Each template record has an optional `for` field:

- `'line'`: `draw`, `trace`, `march` and `native-draw`.
- `'fill'`: `wipe`, `rise`, `iris`, `split`, `drop` and `stamp`.
- Not set: the others.

The field is a hint. Nothing stops you from using a `'line'` template on a fill icon. The table above says what you will see.

## Finding ids at runtime

```svelte
<script>
	import { TEMPLATE_IDS } from '@fractaldesign/icons-animated';
	import { Gear } from '@fractaldesign/icons-animated/phosphor';

	let template = $state(TEMPLATE_IDS[0]);
</script>

<select bind:value={template}>
	{#each TEMPLATE_IDS as id (id)}
		<option value={id}>{id}</option>
	{/each}
</select>

<Gear {template} />
```

`TEMPLATE_IDS` lists the ids in the package's order. `TEMPLATES` holds the full records, with `label` and `run`. See [Core Exports and Types](/fractalicons/animated/docs/18-core-exports-and-types).
