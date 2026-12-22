---
title: "Badge"
description: "Displays a badge or a component that looks like a badge."
source: "packages/fractalsvelte-shadcn/docs/content/components/badge.md"
---
## Installation

### Copy and paste the following code into your project.

## Usage

```svelte
<script lang="ts">
  import { Badge } from "@fractaldesign/fractalsvelte-shadcn/badge";
</script>
```

```svelte
<Badge variant="default | outline | secondary | destructive">Badge</Badge>
```

## Variants

Use the `variant` prop to change the variant of the badge.

## With Icon

You can render an icon inside the badge. Use `data-icon="inline-start"` to render the icon on the left and `data-icon="inline-end"` to render the icon on the right.

## With Spinner

You can render a spinner inside the badge. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` prop to the spinner.

## Link

Use the `href` prop to render a link as a badge.

## Custom Colors

You can customize the colors of a badge by adding custom classes such as `bg-green-50 dark:bg-green-800` to the `Badge` component.
