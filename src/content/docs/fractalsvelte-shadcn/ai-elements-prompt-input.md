---
title: "Prompt Input"
description: "A message field with attachments and a send button."
source: "packages/fractalsvelte-shadcn/docs/content/ai-elements/prompt-input.md"
---
Prompt Input is the field the person types into to message the agent. It is an [Input Group](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/input-group.md) with a textarea, an attach button, the [Model Selector](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/model-selector.md) menus and a send button. Attached files show as [Attachment](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/attachment.md) chips above the text.

## Installation

Prompt Input is built with the [Input Group](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/input-group.md), [Attachment](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/attachment.md) and [Dropdown Menu](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/dropdown-menu.md) components.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as InputGroup from "@fractaldesign/fractalsvelte-shadcn/input-group";
</script>
```

```svelte showLineNumbers
<form bind:this={form} onsubmit={onSubmit}>
  <InputGroup.Root>
    <InputGroup.Textarea
      bind:value={text}
      placeholder="Ask the agent to change your code..."
      class="p-3"
    />
    <InputGroup.Addon align="block-end">
      <InputGroup.Button
        size="icon-sm"
        variant="outline"
        class="rounded-full"
        aria-label="Attach files"
        onclick={() => input?.click()}
      >
        <PlusIcon />
      </InputGroup.Button>
      <InputGroup.Button
        type="submit"
        size="icon-sm"
        variant="default"
        class="ml-auto rounded-full"
        disabled={!canSend}
        aria-label="Send"
      >
        <ArrowUpIcon />
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</form>
```

## Attachments

The attach button opens a hidden file input. Show each file as an [Attachment](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/attachment.md) in an addon with `align="block-start"`, with a button to remove it.

## Model and Effort

Put the two [Model Selector](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/model-selector.md) menus in the `block-end` addon, between the attach and send buttons. Move `ml-auto` from the send button to the first menu trigger, so both menus sit next to the send button.

## Keyboard

Enter sends the message. Shift+Enter adds a new line.

```svelte showLineNumbers
onkeydown={(event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form?.requestSubmit();
  }
}}
```

## AI SDK

Send the text and the `FileList` from the file input.

```ts showLineNumbers
chat.sendMessage({ text, files });
```

The route streams the reply with `result.toUIMessageStreamResponse()`.
