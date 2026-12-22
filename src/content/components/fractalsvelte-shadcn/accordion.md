---
title: "Accordion"
description: "A vertically stacked set of interactive headings that each reveal a section of content."
source: "packages/fractalsvelte-shadcn/docs/content/components/accordion.md"
---
## Installation

Install `bits-ui`

```sh
pnpm add bits-ui
```

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Accordion from "@fractaldesign/fractalsvelte-shadcn/accordion";
</script>
```

```svelte showLineNumbers
<Accordion.Root type="single">
  <Accordion.Item value="item-1">
    <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
    <Accordion.Content>
      Yes. It adheres to the WAI-ARIA design pattern.
    </Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

## Basic

A basic accordion that shows one item at a time. The first item is open by default.

## Multiple

Use `type="multiple"` to allow multiple items to be open at the same time.

## Disabled

Use the `disabled` prop on `Accordion.Item` to disable individual items.

## Borders

Add `border` to the `Accordion.Root` and `border-b last:border-b-0` to the `Accordion.Item` to add borders to the items.

## Card

Wrap the `Accordion.Root` in a `Card` component.
