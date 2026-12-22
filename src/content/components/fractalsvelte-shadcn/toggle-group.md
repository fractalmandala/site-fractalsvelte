---
title: "Toggle Group"
description: "A set of two-state buttons that can be toggled on or off."
source: "packages/fractalsvelte-shadcn/docs/content/components/toggle-group.md"
---
## Installation

Install `bits-ui`:

```sh
pnpm add bits-ui -D
```

### Copy and paste the following code into your project.

## Usage

```svelte
<script lang="ts">
  import * as ToggleGroup from "@fractaldesign/fractalsvelte-shadcn/toggle-group";
</script>
```

```svelte
<ToggleGroup.Root type="single">
  <ToggleGroup.Item value="a">A</ToggleGroup.Item>
  <ToggleGroup.Item value="b">B</ToggleGroup.Item>
  <ToggleGroup.Item value="c">C</ToggleGroup.Item>
</ToggleGroup.Root>
```

## Outline

Use `variant="outline"` for an outline style.

## Size

Use the `size` prop to change the size of the toggle group.

## Spacing

Use `spacing` to add spacing between toggle group items.

## Vertical

Use `orientation="vertical"` for vertical toggle groups.

## Disabled

## Custom

A custom toggle group example.
