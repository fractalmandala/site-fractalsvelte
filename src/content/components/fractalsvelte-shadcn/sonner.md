---
title: "Sonner"
description: "An opinionated toast component for Svelte."
source: "packages/fractalsvelte-shadcn/docs/content/components/sonner.md"
---
## About

The Sonner component is provided by [svelte-sonner](https://svelte-sonner.vercel.app/), which is a Svelte port of [Sonner](https://sonner.emilkowal.ski/), originally created by [Emil Kowalski](https://twitter.com/emilkowalski_) for React.

## Installation

### Setup theme support

By default, Sonner will use the user's system preferences to determine whether to show the light or dark theme. To get around this, you can either pass in a custom `theme` prop to the component, or simply use [mode-watcher](https://github.com/svecosystem/mode-watcher) which you can hardcode to `dark` or `light` mode should you wish.

You can learn more about setting up Dark Mode support [here](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/dark-mode/index.md).

If you wish to opt out of Dark Mode support, you can uninstall `mode-watcher` and remove the `theme` prop from the component after installing via CLI, or manually install the component and don't include `mode-watcher`

### Run the following command:

### Add the Toaster component

```svelte showLineNumbers title="+layout.svelte" {2,6}
<script lang="ts">
  import { Toaster } from "@fractaldesign/fractalsvelte-shadcn/sonner";
  let { children } = $props();
</script>

<Toaster />

{@render children?.()}
```


Install `svelte-sonner`:

```sh
pnpm add svelte-sonner -D
```

### Copy and paste the following code into your project.

### Add the Toaster component

```svelte showLineNumbers title="+layout.svelte" {2,6}
<script lang="ts">
  import { Toaster } from "@fractaldesign/fractalsvelte-shadcn/sonner";
  let { children } = $props();
</script>

<Toaster />

{@render children?.()}
```


## Usage

```svelte
<script lang="ts">
  import { toast } from "svelte-sonner";
  import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>
```

```svelte
<Button onclick={() => toast("Hello world")}>Show toast</Button>
```

## Types

## Description

## Position

Use the `position` prop to change the position of the toast.

## Changelog

### 2025-12 Icons

We've updated the Sonner component to use icons from `lucide`. Update your `sonner.svelte` file to use the new icons.

```svelte showLineNumbers title="components/ui/sonner.svelte" {2-6,22-36}
<script lang="ts">
  import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
  import InfoIcon from "@lucide/svelte/icons/info";
  import Loader2Icon from "@lucide/svelte/icons/loader-2";
  import OctagonXIcon from "@lucide/svelte/icons/octagon-x";
  import TriangleAlertIcon from "@lucide/svelte/icons/triangle-alert";

  import {
    Toaster as Sonner,
    type ToasterProps as SonnerProps,
  } from "svelte-sonner";
  import { mode } from "mode-watcher";

  let { ...restProps }: SonnerProps = $props();
</script>

<Sonner
  theme={mode.current}
  class="toaster group"
  style="--normal-bg: var(--color-popover); --normal-text: var(--color-popover-foreground); --normal-border: var(--color-border);"
  {...restProps}
  >{#snippet loadingIcon()}
    <Loader2Icon class="size-4 animate-spin" />
  {/snippet}
  {#snippet successIcon()}
    <CircleCheckIcon class="size-4" />
  {/snippet}
  {#snippet errorIcon()}
    <OctagonXIcon class="size-4" />
  {/snippet}
  {#snippet infoIcon()}
    <InfoIcon class="size-4" />
  {/snippet}
  {#snippet warningIcon()}
    <TriangleAlertIcon class="size-4" />
  {/snippet}
</Sonner>
```
