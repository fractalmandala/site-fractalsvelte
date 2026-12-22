---
title: Easing
id: 10
group: customization
description: "Overriding a template's easing with any CSS easing string, and which templates use the back curve."
---

Each template has an easing that suits its motion. The `easing` prop replaces it with any CSS easing string, without changing the template's keyframes.

```svelte
<Heart template="jelly" />                                       <!-- the template's own -->
<Heart template="jelly" easing="ease-out" />                    <!-- standard CSS easing -->
<Heart template="jelly" easing="linear" />                      <!-- constant speed -->
<Heart template="jelly" easing="cubic-bezier(.34,1.56,.64,1)" /> <!-- custom curve -->
```

`easing={null}`, the default, keeps the template's own easing.

## What you can pass

Anything the CSS `animation-timing-function` property accepts:

- Keywords: `linear`, `ease`, `ease-in`, `ease-out`, `ease-in-out`
- Step functions: `steps(4, end)`, `steps(8)`
- Cubic Bézier curves: `cubic-bezier(x1, y1, x2, y2)`

## What the override changes

The engine sets the timing easing of each animation the template creates. That is the curve applied across one iteration. Keyframes that carry their own easing keep it. `glitch` is an example: its keyframes step, and an `easing` override does not remove the steps.

So:

```svelte
<Gear template="spin" easing="linear" />
```

spins at a constant speed. The template's default `ease-in-out` eases in and out of each turn.

## Templates with a back curve

Four templates use `cubic-bezier(.34,1.56,.64,1)`, a curve that overshoots slightly before it settles:

- `cascade`
- `orbit`
- `assemble`
- `flip`

Most of the others use `ease-in-out` or `ease-out`. `march` and `glitch` use `linear`. To remove the overshoot on one of the four:

```svelte
<Heart template="cascade" />                                    <!-- overshoots -->
<Heart template="cascade" easing="ease-out" />                 <!-- no overshoot -->
<Heart template="cascade" easing="cubic-bezier(.22,1,.36,1)" /> <!-- a quint-out curve -->
```

## Easing and loop

With `loop`, the easing controls the join between one iteration and the next. `linear` repeats at a steady rate. An ease that starts and stops at each end pauses slightly at the join. See [Loop](/fractalicons/animated/docs/12-loop).

## When to override

The template author chose the easing for the motion. Override it when you need something specific: a faster UI, a calmer hero, or a stepped effect.
