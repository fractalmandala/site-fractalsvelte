---
title: "Button"
description: "Displays a button or a component that looks like a button."
source: "packages/fractalsvelte-shadcn/docs/content/components/button.md"
---
## Installation

### Copy and paste the following code into your project.

## Usage

```svelte
<script lang="ts">
  import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>

<Button variant="outline">Button</Button>
```

## Cursor

`fractalsvelte-shadcn` uses `cursor: default` on buttons by default.

If you want `cursor: pointer` behavior, add the following rule to your CSS file:

```css showLineNumbers title="app.css"
@layer base {
  button:not(:disabled),
  [role="button"]:not(:disabled) {
    cursor: pointer;
  }
}
```

## Unified Fractalstyler Props (`variant`, `size`, `shape`, `iconOnly`)

`Button` supports the shared `fractalsvelte-shadcn` prop axes from `$lib/tokens.js` alongside all existing shadcn variants and sizes:

- **`variant`**: `default` | `primary` | `secondary` | `themed` | `soft` | `outline` | `ghost` | `destructive` | `link` | `info` | `success` | `warning` | `danger` | `neutral`
- **`size`**: `default` | `xs` | `sm` | `lg` | `icon` | `icon-xs` | `icon-sm` | `icon-lg` | `md` | `bs` | `xl` | `2xl` | `3xl` | `h-xs`..`h-3xl`
- **`shape`**: `rect` | `mincurved` | `modern` | `curved` | `round`
- **`iconOnly`**: `boolean` — applies square `1 / 1` aspect ratio and zero inline padding.

## Size

Use the `size` prop to change the size of the button.

## Default

## Outline

## Secondary

## Ghost

## Destructive

## Link

## Icon

## With Icon

Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the icon for the correct spacing.

## Rounded

Use the `rounded-full` class to make the button rounded.

## Spinner

Render a `<Spinner />` component inside the button to show a loading state. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` attribute to the spinner for the correct spacing.

## Button Group

To create a button group, use the `ButtonGroup` component. See the [Button Group](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/button-group.md) documentation for more details.

## As Link

Pass an `href` prop to `<Button />` to render it as an `<a>` element that looks like a button. You can also use the `buttonVariants` helper to make any other element look like a button.
