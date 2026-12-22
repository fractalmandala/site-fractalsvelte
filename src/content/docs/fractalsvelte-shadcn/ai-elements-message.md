---
title: "Message"
description: "One turn. The person's message, and the agent's reply with its actions."
source: "packages/fractalsvelte-shadcn/docs/content/ai-elements/message.md"
---
Use Message for one turn in a thread. The person's text is a [Bubble](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/bubble.md) on a [Message](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/message.md) with `align="end"`. The agent's reply is markdown on a Message, with actions under it. A thread of these turns is [Chat](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/chat.md).

## Installation

Message is built with the [Message](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/message.md), [Bubble](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/bubble.md), and [Tooltip](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/tooltip.md) components.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import CopyIcon from "@lucide/svelte/icons/copy";
  import * as Bubble from "@fractaldesign/fractalsvelte-shadcn/bubble";
  import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
  import * as Message from "@fractaldesign/fractalsvelte-shadcn/message";
</script>
```

```svelte showLineNumbers
<Message.Root align="end">
  <Message.Content>
    <Bubble.Root align="end" variant="muted">
      <Bubble.Content>How do I add a settings dialog?</Bubble.Content>
    </Bubble.Root>
  </Message.Content>
</Message.Root>
<Message.Root>
  <Message.Content class="gap-2">
    <p>Install Dialog, then open it from the gear button.</p>
    <Message.Footer>
      <Button variant="ghost" size="icon-sm" aria-label="Copy">
        <CopyIcon />
      </Button>
    </Message.Footer>
  </Message.Content>
</Message.Root>
```

See [Message](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/message.md).

## Actions

Put actions in `Message.Footer`. It follows the message alignment, so on the person's turn the actions sit on the right. Use ghost icon buttons with a tooltip for each.

- **Copy** writes the reply to the clipboard and swaps to a check for two seconds.
- **Good response** and **Bad response** are toggles. Set `aria-pressed` so screen readers announce the state.
- **Retry** runs the turn again.
- **Edit** on the person's turn puts the text back in the field.

## Markdown

The reply streams as markdown. Render it with [svelte-streamdown](https://github.com/beynar/svelte-streamdown) and route fenced code to a [Code Block](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/code-block.md#markdown), so code in the reply gets line numbers and a copy button.

## AI SDK

Branch on the message role. The person's turn is the bubble. The agent's turn is the reply, and `chat.regenerate` with the message id runs it again.

```svelte showLineNumbers
<script lang="ts">
  import { Chat } from "@ai-sdk/svelte";

  const chat = new Chat({});
</script>

{#each chat.messages as message (message.id)}
  {#if message.role === "user"}
    <Message.Root align="end">
      <Message.Content>
        <Bubble.Root align="end" variant="muted">
          <Bubble.Content>{getMessageText(message)}</Bubble.Content>
        </Bubble.Root>
      </Message.Content>
    </Message.Root>
  {:else}
    <Message.Root>
      <Message.Content class="gap-2">
        <Streamdown content={getMessageText(message)} />
        <Message.Footer>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Retry"
            onclick={() => chat.regenerate({ messageId: message.id })}
          >
            <RefreshCcwIcon />
          </Button>
        </Message.Footer>
      </Message.Content>
    </Message.Root>
  {/if}
{/each}
```
