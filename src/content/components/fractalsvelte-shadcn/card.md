---
title: "Card"
description: "Displays a card with header, content, and footer."
source: "packages/fractalsvelte-shadcn/docs/content/components/card.md"
---
## Installation

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Card from "@fractaldesign/fractalsvelte-shadcn/card";
</script>
```

```svelte showLineNumbers
<Card.Root>
  <Card.Header>
    <Card.Title>Card Title</Card.Title>
    <Card.Description>Card Description</Card.Description>
    <Card.Action>Card Action</Card.Action>
  </Card.Header>
  <Card.Content>
    <p>Card Content</p>
  </Card.Content>
  <Card.Footer>
    <p>Card Footer</p>
  </Card.Footer>
</Card.Root>
```

## Size

Use the `size="sm"` prop to set the size of the card to small. The small size variant uses smaller spacing.

## Spacing

In addition to the `size` prop, you can use the `--card-spacing` CSS variable to control the spacing between sections and the inset of card parts.

Use negative margins with `-mx-(--card-spacing)` to make content go edge to edge while keeping it aligned with the card inset. When the edge-to-edge content sits above a footer, use `-mb-(--card-spacing)` on `Card.Content` to remove the section gap.

## Image

Add an image before the card header to create a card with an image.
