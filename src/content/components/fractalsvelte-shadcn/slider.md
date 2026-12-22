---
title: "Slider"
description: "An input where the user selects a value from within a given range."
source: "packages/fractalsvelte-shadcn/docs/content/components/slider.md"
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
  import { Slider } from "@fractaldesign/fractalsvelte-shadcn/slider";
  let value = $state(33);
</script>
```

```svelte
<Slider type="single" bind:value max={100} step={1} />
```

## Range

Use `type="multiple"` with an array of two values for a range slider.

## Multiple Thumbs

Use an array with multiple values for multiple thumbs.

## Vertical

Use `orientation="vertical"` for a vertical slider.

## Controlled

## Disabled

Use the `disabled` prop to disable the slider.
