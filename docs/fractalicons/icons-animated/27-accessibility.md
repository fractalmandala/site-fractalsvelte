---
title: Accessibility
id: 27
group: guides-and-advanced
description: "Labelling icons that stand alone, leaving decorative icons hidden, and how reduced motion is handled."
---

An icon can carry meaning, or it can be decoration. The package handles the two cases differently, and you choose which one applies.

## Decorative or meaningful

Ask one question of each icon: does it give information that the text doesn't already give?

- **Decorative.** It sits beside text that already says what it is, such as "Settings". Screen readers should skip it.
- **Meaningful.** It stands alone, such as an icon-only close button or a status indicator. Screen readers need a name for it.

## How the package labels icons

- **Without `label`**, the icon's wrapper has `aria-hidden="true"`. Assistive technology skips it.
- **With `label`**, the wrapper has `role="img"` and `aria-label` set to the label.

Decorative is the default, so most icons need nothing:

```svelte
<button>
	<Gear size={20} />
	Settings
</button>
```

An icon-only button needs a name. The label belongs on the button, which is what gets focus and is clicked. Leave the icon unlabelled:

```svelte
<button aria-label="Settings">
	<Gear size={20} />
</button>
```

If the icon itself carries the meaning, give it a `label`:

```svelte
<Bell label="3 new notifications" template="wave" trigger="mount" />
```

Don't put `label` on an icon that sits inside a button which already has text or an `aria-label`. The name would then be read twice.

## Motion and reduced motion

Some people get dizzy or distracted by motion. The operating system has a setting for this, `prefers-reduced-motion: reduce`, and the package respects it.

When an animation is about to start, the package checks that setting. If it is on, the animation does not start, and the icon stays in its resting state. Nothing else needs to be written.

The check happens when an animation starts. An animation already running when the user changes the setting keeps going until it ends or is stopped. Use `trigger="controlled"` to stop it from your own code.

To turn off an icon's motion on your own terms, for example for a setting in your app, use `trigger="controlled"` and leave `active` false.

## Loops

A looping icon with no way to stop it is the most common cause of motion problems. Keep these in mind:

- Pair `loop` with `trigger="controlled"`, so your code can stop it.
- Show a visible change when the loop ends, such as a different icon or a text change.
- Keep looping icons small and away from large areas of the page.

See [Autoplay and Looping](/fractalicons/animated/docs/22-guide-autoplay-loop).

## Live regions

If an icon shows the result of a background task, put it in a live region so that screen readers announce the change:

```svelte
<div role="status" aria-live="polite">
	{#if isLoading}
		<Gear template="spin" trigger="controlled" active loop label="Loading" />
		Loading…
	{:else if isSaved}
		Saved
	{/if}
</div>
```

The icon animates and the live region announces. Both change together.

## Colour contrast

Icons take the colour of the text around them. Meet the same contrast as body text, at least 4.5:1 against the background, for any icon that carries meaning. Decorative icons are exempt.

## Focus

The icon itself doesn't take focus. The button or link around it does. Keep the focus style visible:

```css
button:focus-visible {
	outline: 2px solid var(--focus);
	outline-offset: 2px;
}
```
