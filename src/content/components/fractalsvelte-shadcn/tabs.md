---
title: "Tabs"
description: "A set of layered sections of content—known as tab panels—that are displayed one at a time."
source: "packages/fractalsvelte-shadcn/docs/content/components/tabs.md"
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
  import * as Tabs from "@fractaldesign/fractalsvelte-shadcn/tabs";
</script>
```

```svelte showLineNumbers
<Tabs.Root value="account" class="w-[400px]">
  <Tabs.List>
    <Tabs.Trigger value="account">Account</Tabs.Trigger>
    <Tabs.Trigger value="password">Password</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="account">
    Make changes to your account here.
  </Tabs.Content>
  <Tabs.Content value="password">Change your password here.</Tabs.Content>
</Tabs.Root>
```

## Line

Use the `variant="line"` prop on `Tabs.List` for a line style.

## Vertical

Use `orientation="vertical"` for vertical tabs.

## Disabled

## Icons
