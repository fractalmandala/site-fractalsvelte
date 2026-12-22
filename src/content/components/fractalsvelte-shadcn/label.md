---
title: "Label"
description: "Renders an accessible label associated with controls."
source: "packages/fractalsvelte-shadcn/docs/content/components/label.md"
---
For form fields, use the [Field](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/field.md) component which includes built-in label, description, and error handling.

## Installation

Install `bits-ui`:

```sh
pnpm add bits-ui -D
```

### Copy and paste the following code into your project.

## Usage

```svelte
<script lang="ts">
  import { Label } from "@fractaldesign/fractalsvelte-shadcn/label";
</script>
```

```svelte
<Label for="email">Your email address</Label>
```

## Label in Field

For form fields, use the [Field](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/field.md) component which includes built-in `Field.Label`, `Field.Description`, and `Field.Error` components.

```svelte
<Field.Field>
  <Field.Label for="email">Your email address</Field.Label>
  <Input id="email" />
</Field.Field>
```
