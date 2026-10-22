---
title: "Spring physics in UI: a catalogue and an assessment"
dek: "A gallery of 153 'spring-physics' micro-interactions, its Svelte port with 160 components, and two motion kits that borrow its curves. What the parameters mean, what the code ships in place of a spring, what happens when you interrupt it or run it on a 120 Hz screen, and which of the 153 earn their place."
kind: Assessment
projects: kinetics, spanda, svelteutils, fractalsvelte-ui (motion primitives)
status: gallery CSS and JS parsed and counted; spring maths computed numerically and checked against Chromium's own timing output; the built gallery loaded in headless Chromium with reduced motion on and off; one interruption trace recorded. Chromium only, at 60 Hz. No Safari or Firefox runs, no real-device frame timing.
date: 2026-10-21
---

# Spring physics in UI: a catalogue and an assessment

The package called spanda takes its name from the Sanskrit word for the primal throb, from the root spand, to throb. Kashmiri Shaiva thought uses it for the pulsation at the root of manifestation: a stillness that vibrates without ever leaving itself. The spring is the plainest scientific model of that idea. A mass is pulled from rest, returns, overshoots, returns again, and the amplitude dies away until the rest position holds. Every spring animation on a screen is a claim that interface elements should behave like that mass.

This essay measures how well four packages in this monorepo keep the claim. The first is `kinetics`, a gallery of 153 micro-interactions, each with a live demo, a parameter readout, and copy-paste CSS and Svelte. The second is `spanda`, which ports the gallery into 160 Svelte components. The third is `svelteutils`, whose easing vocabulary and reduced-motion helpers the others could lean on. The fourth is the motion folder of `fractalsvelte-ui`, with 23 components.

[Amrit: the Kinetics folder is a local copy of a public site, kinetics.colorion.co, whose address sits in every meta tag, and the Spanda README is the stock library template. I have treated the gallery as third-party material that this repo vendors and ports. The brief says 153 micro-interactions "taught you" something. If the gallery is yours, tell me and I will drop the framing and credit nobody.]

## The two numbers that matter

A spring in the gallery's readout is a pair, `spring(320, 24)`, plus a mass of 1. The page's own simulator integrates the equation that those numbers imply: acceleration equals stiffness times the remaining distance, minus damping times velocity. Two derived quantities decide everything a user sees.

The natural frequency is the square root of stiffness over mass. It sets the tempo: how fast the element would swing if nothing slowed it. The damping ratio is damping divided by twice the square root of stiffness times mass. It sets the character: below 1 the element overshoots and rings, at 1 it arrives at the fastest pace that never overshoots, above 1 it creeps. The ratio is the number a designer should be choosing, and the pair `(320, 24)` hides it.

I computed both for the eight distinct pairs the gallery labels, and integrated each to find the overshoot and the time to settle within two percent.

| Pair | Damping ratio | Overshoot | Settles in |
|---|---|---|---|
| spring(320, 24) | 0.67 | 5.7% | 335 ms |
| spring(280, 18) | 0.54 | 13.4% | 346 ms |
| spring(260, 28) | 0.87 | 0.4% | 272 ms |
| spring(360, 22) | 0.58 | 10.6% | 310 ms |
| spring(200, 20) | 0.71 | 4.3% | 420 ms |
| spring(340, 22) | 0.60 | 9.6% | 321 ms |
| spring(300, 24) | 0.69 | 4.8% | 344 ms |
| spring(300, 20) | 0.58 | 10.8% | 339 ms |

Two things stand out. The pairs span overshoot from nearly none to thirteen percent, a real range of feel. And every one of them settles in 270 to 420 milliseconds. That is a useful finding on its own: whatever the parameters, a well-tuned interface spring finishes inside half a second. A spring that rings for a full second has a damping ratio the user will read as a toy.

## What the gallery ships instead

Open the code tab of any spring card and the spring is gone. The readout says `spring(320, 24)`; the CSS says `transition: height 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)`. A cubic Bezier is a curve with a fixed duration, and the one in that line is the well-known ease-out-back shape: it climbs past 1 and returns. Across all the CSS snippets there are 90 uses of `cubic-bezier`. Two curves account for 75 of them: the ease-out-back above (48 uses) and an ease-out-expo, `cubic-bezier(0.16, 1, 0.3, 1)` (27). There are no `linear()` easings, no `@property` registrations and no scroll or view timelines. Fifty-one of the 90 Bezier curves overshoot, and the same curve serves cards whose readouts list five different springs.

That choice has a measurable cost. I compared the shipped curve for `spring(320, 24)` against the real spring's step response. At the shipped half-second, the largest gap between them is 0.149, fifteen percent of the travel. The curve overshoots by 9.8 percent where the spring overshoots by 5.7. The best duration for the curve, found by search, is 0.52 seconds with a root-mean-square gap of 0.044, so no tuning of the duration closes the difference. The pairing for `spring(260, 28)` is worse in kind: that spring is almost critically damped, with 0.4 percent overshoot, and the card ships the same ease-out-back that swings a tenth past the target.

The same curve has spread. `svelteutils` names it `out-back` in its easing vocabulary, `fractalsvelte-ui` carries it as the token `--f-ease-spring`, and the 160 Spanda components contain 133 `cubic-bezier` declarations between them. At least two packages call that one fixed Bezier a spring.

## Real springs in plain CSS

The alternative has been available in browsers for a few years and takes a few hundred bytes. CSS `linear()` accepts a list of sample points and interpolates between them, which lets a stylesheet carry any easing curve, including a spring's. I generated points from the closed-form step response of `spring(320, 24)`, normalised to the 579 milliseconds it takes to settle within a tenth of a percent, and measured how the error falls as the point count grows.

| Points | Largest error | Size of the declaration |
|---|---|---|
| 8 | 0.081 | 64 bytes |
| 16 | 0.036 | 127 bytes |
| 24 | 0.018 | 190 bytes |
| 32 | 0.011 | 249 bytes |
| 48 | 0.005 | 375 bytes |

Thirty-two points are a quarter of a kilobyte and a one-percent error, and the curve overshoots exactly where the physics says it should. I loaded the 32-point version into headless Chromium and sampled the element's position during a Web Animations run. At 50, 100, 150, 200, 300, 400 and 579 milliseconds the browser's value and the analytic spring agree within 0.003 of the travel. I ran this in Chromium only. My understanding is that Safari and Firefox have supported `linear()` since 2023, but I did not test them.

The honest limit of `linear()` is that it is a duration-fixed curve too. It reproduces one spring's shape from rest. It cannot continue from the velocity an interrupted element already has.

## Interrupting a spring

The gallery's own copy makes the claim that matters here. One Spanda accordion carries the line "Springs respond to interruption naturally - duration-based easing cannot", and its implementation is a duration-based Bezier.

I tested what interruption does. An element transitions 100 pixels with the ease-out-back curve; 150 milliseconds in, while it is moving toward the target at about 350 pixels per second, I reverse the target. One frame later the element is moving the other way at 877 pixels per second. The browser starts a fresh curve whose opening slope is steep, so the velocity jumps from plus 350 to minus 877 inside a frame. A real spring with the same parameters, retargeted at the same moment, carries its momentum: one frame after the reversal it is moving at minus 161 pixels per second and is still decelerating through zero. Both trajectories dip below the start on the return, the CSS one by 8.8 pixels and the spring by 5.5.

That jump is what a user experiences as a flick, and it is the difference that justifies the word spring. Where an interface can be interrupted by the next tap, a toggle, an accordion, a drag that snaps home, the motion needs state: a position and a velocity that carry across a change of target. CSS transitions do not offer that, so the work moves to JavaScript, and Svelte already ships it. `svelte/motion` exports a `Spring` class that takes the target as it changes and integrates from the current position and velocity. Its parameters are dimensionless and defined per 60-hertz frame, so the defaults of 0.15 and 0.8 do not compare directly with the gallery's pairs, and its loop scales each step by elapsed time and caps it. None of the four packages imports it.

## The JavaScript loops

Five loops on the page integrate motion in JavaScript, and only one of them uses the clock. The odometer count-up divides elapsed time by duration, so it runs in 1.4 seconds on any display. The other four advance by a fixed amount per animation frame. The interactive spring simulator steps with a constant 1/60 second per frame, and the header oscilloscope adds a constant to its phase. The cursor trail and the pointer tooltip move a fixed fraction of the remaining distance each frame, 0.35 and 0.18.

On a 60 Hz display that works. On a faster one the motion speeds up. The simulator's default spring takes 53 frames to settle, which is 0.88 seconds at 60 Hz, 0.44 at 120 and 0.22 at 240. The trail's time constant shrinks from 39 milliseconds to 19 to 10 across the same displays. A gallery whose subject is feel will feel different on the designer's laptop than on the reader's phone, and the number the readout shows will not say so.

The same demo has a second problem. The cursor trail's loop reschedules itself unconditionally. In my run of the built page, it fired about 60 callbacks per second for the full three seconds I watched, with the pointer nowhere near it and with reduced motion switched on.

## What earns a place

The gallery sorts its 153 cards into three groups, Interaction and Input (51), Feedback and State (51) and Surface and Motion (50). Measured from the snippets, the groups behave differently.

| Group | Cards | Looping forever | Median duration | Overshoot curves among Bezier uses |
|---|---|---|---|---|
| Interaction and Input | 51 | 2 | 400 ms | 32 of 42 |
| Feedback and State | 51 | 29 | 750 ms | 13 of 28 |
| Surface and Motion | 50 | 27 | 1,050 ms | 6 of 20 |

Fifty-nine of the 153 cards, 39 percent, run animations that never stop (the three groups hold 152 by the search index's count, and the 59 includes one card the index does not place). The durations are parsed from the snippets and include loop periods, so the medians for the lower two groups mostly measure how long a cycle takes, not how long a response takes.

A rubric makes the sorting concrete. A motion earns its place when it answers something the user did or something the system changed, finishes in the time the spring analysis says is natural (under half a second for feedback), moves only properties the compositor can animate, and leaves the interface correct when it is removed. Applying that to named cards is my judgement, and I mark it as such.

Tab Pill Glide, Switch Spring, Hold to Confirm, Undo Snackbar, Error Shake, Success Check and Toast Stack each answer an event, carry information the still state lacks (where the selection went, how long until the undo expires, that the field failed), and end. Push Button, with a sixty-millisecond press, is the shortest and one of the most useful. They also expose the property rule: Tab Pill Glide moves a `left` and a `width`, Card Resize animates `height` and Accordion Spring `max-height`. Across the snippets, 13 of the transition declarations move layout-bound properties (`height` 3, `width` 4, `left` 4, `max-height` 1, `font-size` 1), and the Card Resize description says "no JS layout thrash" about an effect that triggers layout every frame while it overshoots by almost ten percent of its own height.

Aurora Drift, Breathing Orb, Neon Glow Pulse and Caustic Glass answer nothing. They run indefinitely, they carry no state, and they exist to show that the page is alive. They suit a hero section the user can leave. Inside a product they buy attention at the price of the battery, and under the rule of WCAG 2.2.2, which asks for a way to pause, stop or hide any automatically starting motion that lasts more than five seconds, they need a pause control the snippets do not include.

The pattern in the measurements is that overshoot belongs to input. Of the 51 overshooting Bezier uses, 32 sit in the first group, where a user's tap or drag supplies the energy, and the springs there settle in about a third of a second. The feedback and surface groups lean on slow linear and ease-in-out loops, which have no physics to measure.

## Reduced motion

Here the four packages part ways, and the numbers are short.

| Package | Components or snippets | Handle reduced motion |
|---|---|---|
| kinetics (gallery page) | one global rule | yes, for CSS |
| kinetics (copy-paste snippets) | 153 | 0 |
| spanda | 160 components | 0 |
| fractalsvelte-ui motion | 23 components | 2 (StaggerList, Marquee) |
| svelteutils | helpers | reactive `reducedMotion()` and a one-shot check, used by its view transitions |

The gallery page contains a single `@media (prefers-reduced-motion: reduce)` rule that sets animation and transition durations to a thousandth of a millisecond and the iteration count to one. I tested its effect. With reduced motion off, the page holds 186 running CSS animations, every one of them infinite. With it on, it holds none. That rule is real protection for the gallery itself. It also strips everything, including the transitions that tell a user a toggle moved, and it cannot reach the JavaScript loop, which kept running.

The copy-paste code is the problem. A developer who clicks Copy on a card gets the CSS and the Svelte, and neither includes the media query. The rule lives in the gallery's base stylesheet and is left behind with it. Spanda inherits the gap at larger scale: 160 components, 157 with their own scoped style blocks, 465 hard-coded hex colours across 129 files, and no reduced-motion handling in any component, only the same global stylesheet rule.

`svelteutils` already has the right primitive. `reducedMotion()` returns a reactive value that updates if the user changes the system setting while the page is open, and it replaces the one-shot `matchMedia` read that `fractalsvelte-ui` still uses in its two compliant components. A component that reads it can do better than strip motion. It can swap the travelling, scaling and overshooting part of an effect for a short opacity change, keep the state information and drop the vestibular trigger.

## What to take from it

A spring is two numbers once you take the mass as one: stiffness for tempo, damping for character. Choose them through the damping ratio. At the gallery's tempos, a ratio between 0.55 and 0.9 gives 0.4 to 13 percent overshoot and a settle under 0.45 seconds, which is the range its own pairs occupy.

The gallery's springs are Bezier curves, and four packages have copied one of them. A 32-point `linear()` easing reproduces a real spring within one percent in 249 bytes and works in Chromium today. Neither technique carries velocity across an interruption, so wherever the next input can arrive mid-motion, the spring has to live in JavaScript, and `svelte/motion` already provides one that no package here uses. A fixed step per frame makes feel depend on the refresh rate. Time-based integration removes that.

Fifty-nine of 153 effects never stop, and no copied snippet knows what reduced motion is. Put the reduced-motion check in the component, build it on `reducedMotion()`, replace motion instead of removing it, and give any loop that outlives five seconds a pause control. The first fix is a one-line import. The rest follow from deciding that the 153 are a catalogue to choose from. For most products, a small fraction belongs in the interface and the rest is decoration for a landing page.

[Amrit: I can write the replacement for the shared curve: a small `spring()` helper in `svelteutils` that returns a `linear()` string from stiffness, damping and mass, plus a velocity-carrying wrapper around `svelte/motion`'s `Spring`. Shall I?]
