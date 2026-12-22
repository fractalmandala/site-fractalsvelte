---
title: "Suggestion"
description: "A short prompt you can send to the agent in one click."
source: "packages/fractalsvelte-shadcn/docs/content/ai-elements/suggestion.md"
---
Suggestion is a prompt you send without typing. Each one is a [Button](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/button.md) with the prompt as its label. Put a row of them above the [Prompt Input](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/prompt-input.md).

## Installation

Suggestion is built with the [Button](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/button.md) component.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>
```

```svelte showLineNumbers
<div
  class="scrollbar-none flex scroll-fade-x gap-2 overflow-x-auto overscroll-x-contain"
>
  {#each suggestions as suggestion, index (index)}
    <Button
      variant="outline"
      size="sm"
      class="shrink-0"
      onclick={() => send(suggestion)}
    >
      {suggestion}
    </Button>
  {/each}
</div>
```

## Scrolling

The row scrolls sideways when the suggestions do not fit. [`scroll-fade-x`](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/utils/scroll-fade.md) fades the edge that has more to show, and `shrink-0` keeps each label on one line.

## AI SDK

The label is the message. Send it as is.

```ts showLineNumbers
chat.sendMessage({ text: suggestion });
```
