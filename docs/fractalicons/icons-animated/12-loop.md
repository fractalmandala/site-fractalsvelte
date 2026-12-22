---
title: Loop
id: 12
group: customization
description: "Repeating an animation forever with loop, which templates repeat by themselves, and which ones look right repeating."
---

`loop` repeats the template forever instead of playing it once.

```svelte
<Gear template="spin" trigger="mount" loop />
```

This icon starts turning when it renders and never stops.

## How it works

For every animation the template creates, `loop` sets the iteration count to infinity. The keyframes are unchanged. Only the number of times they play changes.

Four templates already repeat without `loop`: `tada`, `wave`, `march` and `boil`. Setting `loop` on them has no further effect.

## Templates that look right repeating

| Template | Repeating look |
| --- | --- |
| `spin` | A steady rotation: the classic loader |
| `wave` | Shapes hop in turn: a typing indicator |
| `march` | Dashes run along the strokes: a progress or activity line |
| `boil` | Shapes jiggle: ambient, organic motion |
| `jelly` | A squash that repeats: a heartbeat |
| `swing` | A sway that repeats: a pendulum |
| `glitch` | Jitter: a status or debug signal |

## Templates that look wrong repeating

Reveals and entrances play from a hidden state each time. Repeating them makes the icon flash on and off:

- Reveals: `draw`, `trace`, `native-draw`, `wipe`, `rise`, `iris`, `split`
- Entrances: `pop`, `cascade`, `orbit`, `assemble`, `flip`, `drop`, `stamp`

If you want a repeating loader, use one of the templates in the first table.

## Loop with controlled triggers

`loop` works with every trigger. The combination that comes up most is `controlled` with `loop`:

```svelte
<Gear template="spin" trigger="controlled" active={isLoading} loop />
```

The icon loops only while `isLoading` is `true`. When it becomes `false` the animation stops and the icon returns to rest. See [Parent-Controlled Animation](/fractalicons/animated/docs/20-guide-controlled).

## Stopping a loop

- Set the `active` prop to `false` with `trigger="controlled"`.
- Change `trigger` away from `'controlled'`. The running animation is cancelled.
- Remove the icon from the page.

## Performance

A repeating animation costs work for as long as it runs. If you show many at once:

- Lower `speed` for ambient motion.
- Use `trigger="controlled"` and set `active` only for icons that are on screen.
- Remove icons that are not needed.
