---
title: "Aspect Ratio"
description: "Displays content within a desired ratio."
source: "packages/fractalsvelte-shadcn/docs/content/components/aspect-ratio.md"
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
  import { AspectRatio } from "@fractaldesign/fractalsvelte-shadcn/aspect-ratio";
</script>
```

```svelte showLineNumbers
<AspectRatio ratio={16 / 9}>
  <img src="..." alt="Image" class="rounded-md object-cover" />
</AspectRatio>
```

## Square

A square aspect ratio component using the `ratio={1 / 1}` prop. This is useful for displaying images in a square format.

## Portrait

A portrait aspect ratio component using the `ratio={9 / 16}` prop. This is useful for displaying images in a portrait format.
