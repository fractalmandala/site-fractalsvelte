---
title: "Vite"
description: "How to setup fractalsvelte-shadcn in a Vite project."
source: "packages/fractalsvelte-shadcn/docs/content/installation/vite.md"
---
### Install the package

Install `@fractaldesign/fractalsvelte-shadcn` from [npm](/fractalsvelte-shadcn):

```sh
pnpm add @fractaldesign/fractalsvelte-shadcn
```

### Import the pure CSS stylesheet

Import `@fractaldesign/fractalsvelte-shadcn/styles` in your app entry (`src/main.ts` or `src/App.svelte`):

```ts title="src/main.ts" showLineNumbers
import "@fractaldesign/fractalsvelte-shadcn/styles";
```

### Use components

Import any component from `@fractaldesign/fractalsvelte-shadcn/<component>` and customize `variant`, `size`, `shape`, or `class`:

```svelte {2,5} showLineNumbers
<script lang="ts">
  import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>

<Button variant="outline" shape="curved">Click me</Button>
```
