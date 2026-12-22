---
title: "Subagent"
description: "Displays a subagent run, with its tool calls and result."
source: "packages/fractalsvelte-shadcn/docs/content/ai-elements/subagent.md"
---
Subagent is a line for work the agent hands to a subagent. The run is the title, like "Ran the research agent". Open it for the tool calls the subagent made and what it found.

Subagent is built with `Trace` with a `Trace.Collapsible` for the run and a nested `Trace` for its tool calls.

## Installation

Subagent is built with the [Trace](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/trace.md), [Code Block](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/code-block.md) and [Badge](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/badge.md) components.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Trace from "@fractaldesign/fractalsvelte-shadcn/trace";
</script>
```

```svelte showLineNumbers
<Trace.Root>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <CircleCheckIcon />
        </Trace.Icon>
        <Trace.Title>Ran the research agent</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent class="flex flex-col gap-3">
      <Trace.Root>
        <Trace.Line>
          <Trace.Icon>
            <CircleCheckIcon />
          </Trace.Icon>
          <Trace.Title>Ran grep -rn cacheKey scripts</Trace.Title>
        </Trace.Line>
      </Trace.Root>
      <p>The cache is keyed on the commit SHA.</p>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Running

While the subagent runs, the line has `status="running"` and its content shows the tool calls so far. Add the result when the subagent finishes.

## Details

Put the task the subagent was given at the top of the content, with its model and tools as [Badge](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/badge.md) items. Show how long it ran in a `Trace.Description` after the title.

## AI SDK

With the AI SDK, a subagent is a tool whose `execute` yields the subagent's `UIMessage` as it streams. Render the tool part as the line and `part.output.parts` as the nested `Trace`. Map each nested tool part as in [Tool](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/tool.md#states).

Each yield is a preliminary output: the part is `output-available` with `preliminary: true`. The final output replaces it, so check `preliminary` before you show "Ran".

| Tool part state                                         | `Trace.Line` status                | Title           |
| ------------------------------------------------------- | ---------------------------------- | --------------- |
| `input-streaming`, `input-available`                    | `"running"` while the chat streams | Running …       |
| `output-available` with `preliminary: true`             | `"running"` while the chat streams | Running …       |
| `output-available`                                      | none                               | Ran …           |
| `output-error`, or a running state after the chat stops | `"error"`                          | Failed to run … |

## API Reference

See [Trace](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/trace.md#api-reference).
