---
title: "Navigation Menu"
description: "A collection of links for navigating websites."
source: "packages/fractalsvelte-shadcn/docs/content/components/navigation-menu.md"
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
  import * as NavigationMenu from "@fractaldesign/fractalsvelte-shadcn/navigation-menu";
</script>
```

```svelte showLineNumbers
<NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Item One</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Link>Link</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

## Link Component

Use the `href` prop on `NavigationMenu.Link` to render a link. You can style it like a trigger with `navigationMenuTriggerStyle()`.

```svelte showLineNumbers
<script lang="ts">
  import * as NavigationMenu from "@fractaldesign/fractalsvelte-shadcn/navigation-menu";
  import { navigationMenuTriggerStyle } from "@fractaldesign/fractalsvelte-shadcn/navigation-menu";
</script>

<NavigationMenu.Item>
  <NavigationMenu.Link href="/docs" class={navigationMenuTriggerStyle()}>
    Documentation
  </NavigationMenu.Link>
</NavigationMenu.Item>
```
