---
title: "Tooltip"
description: "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it."
source: "packages/fractalsvelte-shadcn/docs/content/components/tooltip.md"
---
## Installation

Install `bits-ui`:

```sh
pnpm add bits-ui -D
```

### Copy and paste the following code into your project.

## Usage

The `Tooltip.Provider` component should be placed once in your root layout, wrapping all content that will contain tooltips. This ensures that only one tooltip within the provider can be open at a time.

```svelte title="src/routes/+layout.svelte" showLineNumbers
<script lang="ts">
  import * as Tooltip from "@fractaldesign/fractalsvelte-shadcn/tooltip";

  let { children } = $props();
</script>
```

```svelte showLineNumbers
<Tooltip.Provider>
  {@render children()}
</Tooltip.Provider>
```

Then use tooltips anywhere in your app:

```svelte
<script lang="ts">
  import * as Tooltip from "@fractaldesign/fractalsvelte-shadcn/tooltip";
</script>

<Tooltip.Root>
  <Tooltip.Trigger>Hover</Tooltip.Trigger>
  <Tooltip.Content>
    <p>Add to library</p>
  </Tooltip.Content>
</Tooltip.Root>
```

### Nested Providers

You can nest providers to create groups with different settings. Tooltips use the closest ancestor provider. This is useful when you want instant tooltips in specific areas:

```svelte
<Tooltip.Provider delayDuration={0}>
  <!-- Tooltips here will open instantly -->
</Tooltip.Provider>
```

## Side

Use the `side` prop to change the position of the tooltip.

## With Keyboard Shortcut

## Disabled Button

Show a tooltip on a disabled button by wrapping it with a span.

## Changelog

### 2025-12 Update tooltip colors

We've updated the tooltip colors to use the foreground color for the background and the background color for the foreground.

Replace `bg-primary text-primary-foreground` with `bg-foreground text-background` for `<Tooltip.Content />`.
