---
title: "Collapsible"
description: "An interactive component which expands/collapses a panel."
source: "packages/fractalsvelte-shadcn/docs/content/components/collapsible.md"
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
  import * as Collapsible from "@fractaldesign/fractalsvelte-shadcn/collapsible";
</script>
```

```svelte showLineNumbers
<Collapsible.Root>
  <Collapsible.Trigger>Can I use this in my project?</Collapsible.Trigger>
  <Collapsible.Content>
    Yes. Free to use for personal and commercial projects. No attribution
    required.
  </Collapsible.Content>
</Collapsible.Root>
```

## Controlled State

Use `bind:open` to control the state.

```svelte showLineNumbers
<script lang="ts">
  import * as Collapsible from "@fractaldesign/fractalsvelte-shadcn/collapsible";

  let open = $state(false);
</script>

<Collapsible.Root bind:open>
  <Collapsible.Trigger>Toggle</Collapsible.Trigger>
  <Collapsible.Content>Content</Collapsible.Content>
</Collapsible.Root>
```

## Basic

## Settings Panel

Use a trigger button to reveal additional settings.

## File Tree

Use nested collapsibles to build a file tree.
