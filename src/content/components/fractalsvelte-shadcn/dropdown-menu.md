---
title: "Dropdown Menu"
description: "Displays a menu to the user — such as a set of actions or functions — triggered by a button."
source: "packages/fractalsvelte-shadcn/docs/content/components/dropdown-menu.md"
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
  import * as DropdownMenu from "@fractaldesign/fractalsvelte-shadcn/dropdown-menu";
</script>
```

```svelte showLineNumbers
<DropdownMenu.Root>
  <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Group>
      <DropdownMenu.Label>My Account</DropdownMenu.Label>
      <DropdownMenu.Item>Profile</DropdownMenu.Item>
      <DropdownMenu.Item>Billing</DropdownMenu.Item>
    </DropdownMenu.Group>
    <DropdownMenu.Separator />
    <DropdownMenu.Group>
      <DropdownMenu.Item>Team</DropdownMenu.Item>
      <DropdownMenu.Item>Subscription</DropdownMenu.Item>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

## Basic

A basic dropdown menu with labels and separators.

## Submenu

Use `DropdownMenu.Sub` to nest secondary actions.

## Shortcuts

Add `DropdownMenu.Shortcut` to show keyboard hints.

## Icons

Combine icons with labels for quick scanning.

## Checkboxes

Use `DropdownMenu.CheckboxItem` for toggles.

## Checkboxes Icons

Add icons to checkbox items.

## Radio Group

Use `DropdownMenu.RadioGroup` for exclusive choices.

## Radio Icons

Show radio options with icons.

## Destructive

Use `variant="destructive"` for irreversible actions.

## Avatar

An account switcher dropdown triggered by an avatar.

## Complex

A richer example combining groups, icons, and submenus.
