---
title: "Input Group"
description: "Add addons, buttons, and helper content to inputs."
source: "packages/fractalsvelte-shadcn/docs/content/components/input-group.md"
---
## Installation

Install `@lucide/svelte`:

```sh
pnpm add @lucide/svelte -D
```

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as InputGroup from "@fractaldesign/fractalsvelte-shadcn/input-group";
  import SearchIcon from "@lucide/svelte/icons/search";
</script>
```

```svelte showLineNumbers
<InputGroup.Root>
  <InputGroup.Input placeholder="Search..." />
  <InputGroup.Addon>
    <SearchIcon />
  </InputGroup.Addon>
  <InputGroup.Addon align="inline-end">
    <InputGroup.Button>Search</InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Align

Use the `align` prop on `InputGroup.Addon` to position the addon relative to the input.

For proper focus management, `InputGroup.Addon` should always be placed after `InputGroup.Input` or `InputGroup.Textarea` in the DOM. Use the `align` prop to visually position the addon.

### inline-start

Use `align="inline-start"` to position the addon at the start of the input. This is the default.

### inline-end

Use `align="inline-end"` to position the addon at the end of the input.

### block-start

Use `align="block-start"` to position the addon above the input.

### block-end

Use `align="block-end"` to position the addon below the input.

## Icon

## Text

## Button

## Kbd

## Dropdown

## Spinner

## Textarea

## Custom Input

Add the `data-slot="input-group-control"` attribute to your custom input for automatic focus state handling.

Here's an example of a custom auto-resizing textarea.
