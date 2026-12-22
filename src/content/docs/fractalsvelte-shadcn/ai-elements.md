---
title: "AI Elements"
description: "Patterns for agentic interfaces, built from shadcn-svelte components."
source: "packages/fractalsvelte-shadcn/docs/content/ai-elements/index.md"
---
AI Elements are patterns for building agentic interfaces. Each one is a composition of shadcn-svelte components that you copy into your project. There is no package to install. The code is yours.

A [Chat](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/chat.md) is a list of [Message](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/message.md) turns inside a [Message Scroller](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/message-scroller.md). The steps an agent takes inside a turn, like [Reasoning](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/reasoning.md), [Tool](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/tool.md) and [Plan](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/plan.md), are built on [Trace](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/trace.md), so every step has the same shape.

The examples use [`@ai-sdk/svelte`](https://ai-sdk.dev/docs/getting-started/svelte). The patterns only read message parts, so they work with any source of messages.

## Patterns

&lt;div class="mt-6 grid gap-4 sm:grid-cols-2">

    &lt;div class="font-medium">Chain of Thought&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A summary that expands into the steps an agent took.&lt;/div>

    &lt;div class="font-medium">Chat&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">The thread. Message Scroller keeps your place while the reply streams.&lt;/div>

    &lt;div class="font-medium">Checkpoint&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A point in the conversation you can return to.&lt;/div>

    &lt;div class="font-medium">Confirmation&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A prompt to approve or deny a tool before it runs.&lt;/div>

    &lt;div class="font-medium">Context&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">How much of the context window the conversation has used.&lt;/div>

    &lt;div class="font-medium">File Tree&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">The files the agent changed, as a folder tree.&lt;/div>

    &lt;div class="font-medium">Inline Citation&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A source in the sentence that opens on hover.&lt;/div>

    &lt;div class="font-medium">Message&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">One turn. The person's message, and the agent's reply with its actions.&lt;/div>

    &lt;div class="font-medium">Model Selector&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">Two menus. One picks the model the agent runs, the other picks how hard it thinks.&lt;/div>

    &lt;div class="font-medium">Plan&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">The steps the agent plans to take, and how far it has got.&lt;/div>

    &lt;div class="font-medium">Prompt Input&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A message field with attachments and a send button.&lt;/div>

    &lt;div class="font-medium">Queue&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">The agent's todo list, split into what is left and what is done.&lt;/div>

    &lt;div class="font-medium">Reasoning&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">The agent's thinking as it streams.&lt;/div>

    &lt;div class="font-medium">Sources&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">The links the agent used for a reply.&lt;/div>

    &lt;div class="font-medium">Stack Trace&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A failed tool call and its stack frames.&lt;/div>

    &lt;div class="font-medium">Subagent&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A subagent run, with its tool calls and result.&lt;/div>

    &lt;div class="font-medium">Suggestion&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A short prompt you can send to the agent in one click.&lt;/div>

    &lt;div class="font-medium">Task&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">The steps the agent takes, as it takes them.&lt;/div>

    &lt;div class="font-medium">Terminal&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A command the agent runs, with its output as it streams.&lt;/div>

    &lt;div class="font-medium">Test Results&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A test run by the agent, with its suites and failures.&lt;/div>

    &lt;div class="font-medium">Tool&lt;/div>
    &lt;div class="leading-relaxed text-muted-foreground">A tool call the agent makes, from input to output.&lt;/div>

&lt;/div>

## Getting Started

Add the components most patterns are built on:

Then open a pattern above and copy its code into your project. Each page lists any other components it needs.
