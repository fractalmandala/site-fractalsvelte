---
title: "Context Menu"
description: "Displays a menu of actions triggered by a right click."
source: "packages/fractalsvelte-shadcn/docs/content/components/context-menu.md"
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
  import * as ContextMenu from "@fractaldesign/fractalsvelte-shadcn/context-menu";
</script>
```

```svelte showLineNumbers
<ContextMenu.Root>
  <ContextMenu.Trigger>Right click here</ContextMenu.Trigger>
  <ContextMenu.Content>
    <ContextMenu.Item>Profile</ContextMenu.Item>
    <ContextMenu.Item>Billing</ContextMenu.Item>
    <ContextMenu.Item>Team</ContextMenu.Item>
    <ContextMenu.Item>Subscription</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu.Root>
```

## Basic

A simple context menu with a few actions.

## Submenu

Use `ContextMenu.Sub` to nest secondary actions.

## Shortcuts

Add `ContextMenu.Shortcut` to show keyboard hints.

## Groups

Group related actions and separate them with dividers.

## Icons

Combine icons with labels for quick scanning.

## Checkboxes

Use `ContextMenu.CheckboxItem` for toggles.

## Radio

Use `ContextMenu.RadioItem` for exclusive choices.

## Destructive

Use `variant="destructive"` to style the menu item as destructive.

## Sides

Control submenu placement with `side` and `align` props.
