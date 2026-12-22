---
title: "Button Group"
description: "A container that groups related buttons together with consistent styling."
source: "packages/fractalsvelte-shadcn/docs/content/components/button-group.md"
---
## Installation

### Copy and paste the following code into your project.

## Usage

```svelte
<script lang="ts">
  import * as ButtonGroup from "@fractaldesign/fractalsvelte-shadcn/button-group";
</script>
```

```svelte
<ButtonGroup.Root>
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</ButtonGroup.Root>
```

## Accessibility

- The `ButtonGroup.Root` component has the `role` attribute set to `group`.
- Use `Tab` to navigate between the buttons in the group.
- Use `aria-label` or `aria-labelledby` to label the button group.

```svelte showLineNumbers
<ButtonGroup.Root aria-label="Button group">
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</ButtonGroup.Root>
```

## ButtonGroup vs ToggleGroup

- Use the `ButtonGroup` component when you want to group buttons that perform an action.
- Use the `ToggleGroup` component when you want to group buttons that toggle a state.

## Orientation

Set the `orientation` prop to change the button group layout.

## Size

Control the size of buttons using the `size` prop on individual buttons.

## Nested

Nest `<ButtonGroup.Root>` components to create button groups with spacing.

## Separator

The `ButtonGroup.Separator` component visually divides buttons within a group.

Buttons with variant `outline` do not need a separator since they have a border. For other variants, a separator is recommended to improve the visual hierarchy.

## Split

Create a split button group by adding two buttons separated by a `ButtonGroup.Separator`.

## Input

Wrap an `Input` component with buttons.

## Input Group

Wrap an `InputGroup` component to create complex input layouts.

## Dropdown Menu

Create a split button group with a `DropdownMenu` component.

## Select

Pair with a `Select` component.

## Popover

Use with a `Popover` component.
