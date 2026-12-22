---
title: "Popover"
description: "Displays rich content in a portal, triggered by a button."
source: "packages/fractalsvelte-shadcn/docs/content/components/popover.md"
---
## Installation

Install `bits-ui`:

```sh
pnpm add bits-ui -D
```

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Popover from "@fractaldesign/fractalsvelte-shadcn/popover";
</script>
```

```svelte showLineNumbers
<Popover.Root>
  <Popover.Trigger>Open</Popover.Trigger>
  <Popover.Content>Place content for the popover here.</Popover.Content>
</Popover.Root>
```

## Basic

A simple popover with a header, title, and description.

## Align

Use the `align` prop on `Popover.Content` to control the horizontal alignment.

## With Form

A popover with form fields inside.
