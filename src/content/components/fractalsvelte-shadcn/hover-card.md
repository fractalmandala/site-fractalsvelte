---
title: "Hover Card"
description: "For sighted users to preview content available behind a link."
source: "packages/fractalsvelte-shadcn/docs/content/components/hover-card.md"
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
  import * as HoverCard from "@fractaldesign/fractalsvelte-shadcn/hover-card";
</script>
```

```svelte showLineNumbers
<HoverCard.Root>
  <HoverCard.Trigger>Hover</HoverCard.Trigger>
  <HoverCard.Content>
    SvelteKit - Web development, streamlined
  </HoverCard.Content>
</HoverCard.Root>
```

## Trigger Delays

Use `openDelay` and `closeDelay` on `HoverCard.Root` to control when the card opens and closes.

```svelte showLineNumbers
<HoverCard.Root openDelay={100} closeDelay={200}>
  <HoverCard.Trigger>Hover</HoverCard.Trigger>
  <HoverCard.Content>Content</HoverCard.Content>
</HoverCard.Root>
```

## Positioning

Use the `side` and `align` props on `HoverCard.Content` to control placement.

```svelte showLineNumbers
<HoverCard.Root>
  <HoverCard.Trigger>Hover</HoverCard.Trigger>
  <HoverCard.Content side="top" align="start">Content</HoverCard.Content>
</HoverCard.Root>
```

## Basic

## Sides
