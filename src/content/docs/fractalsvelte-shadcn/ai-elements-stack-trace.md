---
title: "Stack Trace"
description: "Displays a failed tool call and its stack frames."
source: "packages/fractalsvelte-shadcn/docs/content/ai-elements/stack-trace.md"
---
Stack Trace is a line for a tool call that failed. The error is the title, like "Failed: TypeError". Open it for the stack frames, which can link to the file and line.

Stack Trace is built with `Trace` with a `Trace.Collapsible` for the frames.

## Installation

Stack Trace is built with the [Trace](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/trace.md) and [Code Block](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/code-block.md) components.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Trace from "@fractaldesign/fractalsvelte-shadcn/trace";

  const [error, ...frames] = stack.split("\n").map((line) => line.trim());
</script>
```

```svelte showLineNumbers
<Trace.Root>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="error">
        <Trace.Icon>
          <CircleXIcon />
        </Trace.Icon>
        <Trace.Title>Failed: {error}</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <div
        class="flex flex-col gap-2 rounded-md bg-muted p-3 font-mono text-xs"
      >
        <p class="text-destructive">{error}</p>
        <ol>
          {#each frames as frame, index (index)}
            <li
              class={frame.includes("node_modules")
                ? undefined
                : "text-foreground"}
            >
              {frame}
            </li>
          {/each}
        </ol>
      </div>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

The title truncates, so repeat the full error at the top of the content. Frames from `node_modules` stay muted, so your own frames stand out.

## Frame Links

Turn your own frames into links that open the file at the line. Fold the framework frames into a collapsible line of their own, so the frames you can fix come first.

## AI SDK

When a tool throws, its part is `output-error`. By default `errorText` is only the error message, with no frames. Return `error.stack` from `onError` in `toUIMessageStreamResponse` to send them.

```ts showLineNumbers title="src/routes/api/chat/+server.ts"
return result.toUIMessageStreamResponse({
  onError: (error) =>
    error instanceof Error ? (error.stack ?? error.message) : String(error),
});
```

A stack shows file paths from your server, so only send it in development.

```svelte showLineNumbers
{#if part.state === "output-error"}
  {@const [error, ...frames] = part.errorText
    .split("\n")
    .map((line) => line.trim())}
  <Trace.Collapsible>…</Trace.Collapsible>
{/if}
```

Map the other tool states as in [Tool](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/tool.md#states).

## API Reference

See [Trace](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/trace.md#api-reference).
