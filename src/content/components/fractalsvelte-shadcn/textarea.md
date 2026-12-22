---
title: "Textarea"
description: "Displays a form textarea or a component that looks like a textarea."
source: "packages/fractalsvelte-shadcn/docs/content/components/textarea.md"
---
## Installation

### Copy and paste the following code into your project.

## Usage

```svelte
<script lang="ts">
  import { Textarea } from "@fractaldesign/fractalsvelte-shadcn/textarea";
</script>
```

```svelte
<Textarea />
```

## Field

Use `Field.Field`, `Field.Label`, and `Field.Description` to create a textarea with a label and description.

## Disabled

Use the `disabled` prop to disable the textarea. To style the disabled state, add the `data-disabled` attribute to the `Field.Field` component.

## Invalid

Use the `aria-invalid` prop to mark the textarea as invalid. To style the invalid state, add the `data-invalid` attribute to the `Field.Field` component.

## Button

Pair with `Button` to create a textarea with a submit button.
