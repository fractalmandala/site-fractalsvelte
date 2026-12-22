---
title: "Command"
description: "Command menu for search and quick actions."
source: "packages/fractalsvelte-shadcn/docs/content/components/command.md"
---
## About

The `<Command />` component uses the [`Command`](https://bits-ui.com/docs/components/command) component from [Bits UI](https://bits-ui.com), which is inspired by [`cmdk`](https://github.com/dip/cmdk).

## Installation

Install `bits-ui`:

```sh
pnpm add bits-ui -D
```

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Command from "@fractaldesign/fractalsvelte-shadcn/command";
</script>
```

```svelte showLineNumbers
<Command.Root>
  <Command.Input placeholder="Type a command or search..." />
  <Command.List>
    <Command.Empty>No results found.</Command.Empty>
    <Command.Group heading="Suggestions">
      <Command.Item>Calendar</Command.Item>
      <Command.Item>Search Emoji</Command.Item>
      <Command.Item>Calculator</Command.Item>
    </Command.Group>
    <Command.Separator />
    <Command.Group heading="Settings">
      <Command.Item>Profile</Command.Item>
      <Command.Item>Billing</Command.Item>
      <Command.Item>Settings</Command.Item>
    </Command.Group>
  </Command.List>
</Command.Root>
```

## Basic

A simple command menu in a dialog.

## Shortcuts

## Groups

A command menu with groups, icons and separators.

## Scrollable

Scrollable command menu with multiple items.
