---
title: "Resizable"
description: "Accessible resizable panel groups and layouts with keyboard support."
source: "packages/fractalsvelte-shadcn/docs/content/components/resizable.md"
---
## About

The `Resizable` component is built on top of [PaneForge](https://github.com/svecosystem/paneforge) by [Huntabyte](https://github.com/huntabyte). Visit the [PaneForge documentation](https://paneforge.com) for all the available props and abilities of the `Resizable` component.

## Installation

Install `paneforge`:

```sh
pnpm add paneforge@next -D
```

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Resizable from "@fractaldesign/fractalsvelte-shadcn/resizable";
</script>
```

```svelte showLineNumbers
<Resizable.PaneGroup direction="horizontal">
  <Resizable.Pane>One</Resizable.Pane>
  <Resizable.Handle />
  <Resizable.Pane>Two</Resizable.Pane>
</Resizable.PaneGroup>
```

## Vertical

Use `direction="vertical"` for vertical resizing.

## Handle

Use the `withHandle` prop on `Resizable.Handle` to show a visible handle.
