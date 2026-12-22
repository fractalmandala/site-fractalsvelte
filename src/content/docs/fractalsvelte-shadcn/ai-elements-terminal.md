---
title: "Terminal"
description: "Displays a command the agent runs, with its output as it streams."
source: "packages/fractalsvelte-shadcn/docs/content/ai-elements/terminal.md"
---
Terminal is a shell command the agent runs, such as a lint, a test run or a build. The line shows the command, and its output streams in underneath while it runs.

Terminal is built with `Trace` with a `Trace.Collapsible` for each command.

## Installation

Terminal is built with the [Trace](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/trace.md) and [Code Block](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/code-block.md) components.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as CodeBlock from "@fractaldesign/fractalsvelte-shadcn/code-block";
  import * as Trace from "@fractaldesign/fractalsvelte-shadcn/trace";
</script>
```

```svelte showLineNumbers
<Trace.Root>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <TerminalIcon />
        </Trace.Icon>
        <Trace.Title>Ran pnpm build</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={output} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Exit Code

A command that exits with any code other than `0` failed. Set `status="error"`.

| Command                  | `status`    | Title                        |
| ------------------------ | ----------- | ---------------------------- |
| Running                  | `"running"` | Running pnpm build           |
| Exited with `0`          | none        | Ran pnpm build               |
| Exited with another code | `"error"`   | pnpm lint exited with code 1 |

The command is a tool call, so its states map the same way as in [Tool](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/tool.md#states).

## Open While Running

Open the line once the first output arrives, so the output is visible while the command runs. Leave it open or closed after that, as in [Trace](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/trace.md#open-state).

## AI SDK

A tool result arrives only once the command exits. To stream the output while it runs, write it from the tool as a data part with the tool call's id. The AI SDK replaces a data part that has the same id, so the output grows in place.

```ts showLineNumbers
writer.write({
  type: "data-terminal",
  id: toolCallId,
  data: { output },
});
```

On the client, find the data part that matches each tool part.

```ts showLineNumbers
function getOutput(message: ChatMessage, toolCallId: string) {
  for (const part of message.parts) {
    if (part.type === "data-terminal" && part.id === toolCallId) {
      return part.data.output;
    }
  }

  return "";
}
```

## API Reference

See [Trace](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/trace.md#api-reference).
