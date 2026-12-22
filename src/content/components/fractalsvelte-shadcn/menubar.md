---
title: "Menubar"
description: "A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands."
source: "packages/fractalsvelte-shadcn/docs/content/components/menubar.md"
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
  import * as Menubar from "@fractaldesign/fractalsvelte-shadcn/menubar";
</script>
```

```svelte showLineNumbers
<Menubar.Root>
  <Menubar.Menu>
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Content>
      <Menubar.Item>
        New Tab
        <Menubar.Shortcut>⌘T</Menubar.Shortcut>
      </Menubar.Item>
      <Menubar.Item>New Window</Menubar.Item>
      <Menubar.Separator />
      <Menubar.Item>Share</Menubar.Item>
      <Menubar.Separator />
      <Menubar.Item>Print</Menubar.Item>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>
```

## Checkbox

Use `Menubar.CheckboxItem` for toggleable options.

## Radio

Use `Menubar.RadioGroup` and `Menubar.RadioItem` for single-select options.

## Submenu

Use `Menubar.Sub`, `Menubar.SubTrigger`, and `Menubar.SubContent` for nested menus.

## With Icons
