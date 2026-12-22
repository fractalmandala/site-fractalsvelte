---
title: "Scroll Area"
description: "Augments native scroll functionality for custom, cross-browser styling."
source: "packages/fractalsvelte-shadcn/docs/content/components/scroll-area.md"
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
  import { ScrollArea } from "@fractaldesign/fractalsvelte-shadcn/scroll-area";
</script>
```

```svelte showLineNumbers
<ScrollArea class="h-[200px] w-[350px] rounded-md border p-4">
  Jokester began sneaking into the castle in the middle of the night and
  leaving jokes all over the place: under the king's pillow, in his soup, even
  in the royal toilet. The king was furious, but he couldn't seem to stop
  Jokester. And then, one day, the people of the kingdom discovered that the
  jokes left by Jokester were so funny that they couldn't help but laugh. And
  once they started laughing, they couldn't stop.
</ScrollArea>
```

## Horizontal

Use `orientation="horizontal"` for horizontal scrolling.
