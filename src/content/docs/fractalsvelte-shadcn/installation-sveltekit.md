---
title: "SvelteKit"
description: "How to setup fractalsvelte-shadcn in a SvelteKit project."
source: "packages/fractalsvelte-shadcn/docs/content/installation/sveltekit.md"
---
### Install the package

Install `@fractaldesign/fractalsvelte-shadcn` from [npm](/fractalsvelte-shadcn):

```sh
pnpm add @fractaldesign/fractalsvelte-shadcn
```

### Import the pure CSS stylesheet

Import `@fractaldesign/fractalsvelte-shadcn/styles` once in your root layout (`src/routes/+layout.svelte`). No separate `tailwindcss` or `@fractaldesign/fractalstyler` install is required — both the precompiled utilities and the core Fractalstyler CSS layers are bundled inside `@fractaldesign/fractalsvelte-shadcn/styles`:

```svelte title="src/routes/+layout.svelte" showLineNumbers
<script lang="ts">
  import "@fractaldesign/fractalsvelte-shadcn/styles";
  let { children } = $props();
</script>

{@render children()}
```

### Use components

Import any component from `@fractaldesign/fractalsvelte-shadcn/<component>` and customize `variant`, `size`, `shape`, or `class`:

```svelte {2,5} showLineNumbers
<script lang="ts">
  import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>

<Button variant="themed" size="lg" shape="modern">Click me</Button>
```
