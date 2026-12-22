---
title: "Svelte"
description: "Adding dark mode to your Svelte site."
source: "packages/fractalsvelte-shadcn/docs/content/dark-mode/svelte.md"
---
## Install mode-watcher

Start by installing `mode-watcher`:

```sh
pnpm add mode-watcher
```

## Add the ModeWatcher component

Import the `ModeWatcher` component and use it in your root layout:

```svelte title="src/routes/+layout.svelte" showLineNumbers {3,7}
<script lang="ts">
  import "../app.css";
  import { ModeWatcher } from "mode-watcher";
  let { children } = $props();
</script>

<ModeWatcher />
{@render children?.()}
```

## Add a mode toggle

Place a mode toggle on your site to toggle between light and dark mode.
