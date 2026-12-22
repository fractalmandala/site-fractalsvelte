---
title: "Spinner"
description: "An indicator that can be used to show a loading state."
source: "packages/fractalsvelte-shadcn/docs/content/components/spinner.md"
---
## Installation

Install `@lucide/svelte`:

```sh
pnpm add @lucide/svelte -D
```

### Copy and paste the following code into your project.

## Usage

```svelte
<script lang="ts">
  import { Spinner } from "@fractaldesign/fractalsvelte-shadcn/spinner";
</script>
```

```svelte
<Spinner />
```

## Customization

You can replace the default spinner icon with any other icon by editing the `Spinner` component.


```svelte showLineNumbers title="components/ui/spinner/spinner.svelte"
<script lang="ts">
  import LoaderIcon from "@lucide/svelte/icons/loader";
  import { cn } from "$lib/utils.js";
  import type { SVGAttributes } from "svelte/elements";

  let { class: className, ...restProps }: SVGAttributes<SVGSVGElement> =
    $props();
</script>

<LoaderIcon
  role="status"
  aria-label="Loading"
  class={cn("size-4 animate-spin", className)}
  {...restProps}
/>
```

## Size

Use the `size-*` utility class to change the size of the spinner.

## Button

Add a spinner to a button to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.

## Badge

Add a spinner to a badge to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.

## Input Group

## Empty
