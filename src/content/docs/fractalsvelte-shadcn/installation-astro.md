---
title: "Astro"
description: "How to setup fractalsvelte-shadcn in an Astro project."
source: "packages/fractalsvelte-shadcn/docs/content/installation/astro.md"
---
### Create project

Start by creating a new Astro project:

### Add Svelte to your project

Install Svelte using the Astro CLI:

### Install @fractaldesign/fractalsvelte-shadcn

```sh
pnpm add @fractaldesign/fractalsvelte-shadcn
```

### Troubleshoot Svelte library imports

If your Astro build reports `ERR_UNKNOWN_FILE_EXTENSION` for a `.svelte` file from a dependency, add `@fractaldesign/fractalsvelte-shadcn` and its peer helpers to `vite.resolve.noExternal` in `astro.config.mjs`:

```js title="astro.config.mjs" {7-9} showLineNumbers
import { defineConfig } from "astro/config";
import svelte from "@astrojs/svelte";

export default defineConfig({
  integrations: [svelte()],
  vite: {
    resolve: {
      noExternal: ["@fractaldesign/fractalsvelte-shadcn", "@lucide/svelte", "bits-ui", "runed", "svelte-toolbelt"],
    },
  },
});
```

### Import styles & use components

```astro title="src/pages/index.astro" showLineNumbers
---
import "@fractaldesign/fractalsvelte-shadcn/styles";
import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
---

<Button client:load variant="themed" shape="modern">Click me</Button>
```
