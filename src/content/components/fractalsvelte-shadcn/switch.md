---
title: "Switch"
description: "A control that allows the user to toggle between checked and not checked."
source: "packages/fractalsvelte-shadcn/docs/content/components/switch.md"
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
  import { Switch } from "@fractaldesign/fractalsvelte-shadcn/switch";
</script>
```

```svelte
<Switch />
```

## Description

## Choice Card

Card-style selection where `Field.Label` wraps the entire `Field.Field` for a clickable card pattern.

## Disabled

Add the `disabled` prop to the `Switch` component to disable the switch. Add the `data-disabled` prop to the `Field.Field` component for styling.

## Invalid

Add the `aria-invalid` prop to the `Switch` component to indicate an invalid state. Add the `data-invalid` prop to the `Field.Field` component for styling.

## Size

Use the `size` prop to change the size of the switch.
