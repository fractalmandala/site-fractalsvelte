---
title: "Inline Citation"
description: "A source in the sentence that opens on hover."
source: "packages/fractalsvelte-shadcn/docs/content/ai-elements/inline-citation.md"
---
Inline Citation is a source that sits in the sentence it supports. It is a [Hover Card](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/hover-card.md) on a [Button](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/button.md).

To show a list of sources after the reply, use [Sources](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/sources.md).

## Installation

Inline Citation is built with the [Hover Card](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/hover-card.md) and [Button](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/button.md) components.

## Usage

```svelte showLineNumbers
<HoverCard.Root openDelay={10} closeDelay={100}>
  <HoverCard.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="secondary" size="xs">
        {hostname}
      </Button>
    {/snippet}
  </HoverCard.Trigger>
  <HoverCard.Content class="flex w-64 flex-col gap-1">
    <div class="font-medium">{title}</div>
    <a href={url} target="_blank" rel="noreferrer">
      {hostname}
      <span class="sr-only"> (opens in a new tab)</span>
    </a>
  </HoverCard.Content>
</HoverCard.Root>
```

## AI SDK

A `source-url` part is the citation. Set `sendSources: true` on `toUIMessageStreamResponse()`, or write the part yourself.

```ts showLineNumbers title="src/routes/api/chat/+server.ts"
writer.write({
  type: "source-url",
  sourceId: "shadcn",
  url: "https://ui.shadcn.com",
  title: "shadcn/ui",
});
```

```ts showLineNumbers
const sources = $derived(
  message.parts.filter((part) => part.type === "source-url")
);
```

`title` is optional. Fall back to the URL's hostname.
