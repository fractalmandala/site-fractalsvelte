---
title: "Progress"
description: "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar."
source: "packages/fractalsvelte-shadcn/docs/content/components/progress.md"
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
  import { Progress } from "@fractaldesign/fractalsvelte-shadcn/progress";
</script>
```

```svelte showLineNumbers
<Progress value={33} />
```

## Label

Use a `Field` component to add a label to the progress bar.

## Controlled

A progress bar that can be controlled by a slider.
