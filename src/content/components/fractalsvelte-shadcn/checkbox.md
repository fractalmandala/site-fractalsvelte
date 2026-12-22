---
title: "Checkbox"
description: "A control that allows the user to toggle between checked and not checked."
source: "packages/fractalsvelte-shadcn/docs/content/components/checkbox.md"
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
  import { Checkbox } from "@fractaldesign/fractalsvelte-shadcn/checkbox";
</script>
```

```svelte
<Checkbox />
```

## Checked State

Use `bind:checked` to control the checkbox state, or `onCheckedChange` to listen for changes.

```svelte showLineNumbers
<script lang="ts">
  import { Checkbox } from "@fractaldesign/fractalsvelte-shadcn/checkbox";

  let checked = $state(false);
</script>

<Checkbox bind:checked />
```

## Invalid State

Set `aria-invalid` on the checkbox and `data-invalid` on the field wrapper to show the invalid styles.

## Basic

Pair the checkbox with `Field.Field` and `Field.Label` for proper layout and labeling.

## Description

Use `Field.Content` and `Field.Description` for helper text.

## Disabled

Use the `disabled` prop to prevent interaction and add the `data-disabled` attribute to the `<Field.Field>` component for disabled styles.

## Group

Use multiple fields to create a checkbox list.

## Table
