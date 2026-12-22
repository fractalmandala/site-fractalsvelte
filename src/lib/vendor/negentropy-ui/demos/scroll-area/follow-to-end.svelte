<script lang="ts">
  import {
    ScrollArea,
    ScrollAreaViewport,
    ScrollAreaContent,
    ScrollAreaScrollbar,
    ScrollAreaThumb,
    ScrollAreaScrollToEnd,
  } from "@fractaldesign/negentropy-ui/scroll-area"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let messages = $state([
    { from: "Hollis", text: "Launch checklist is ready for Thursday." },
    { from: "Inès", text: "Updated the pricing page copy." },
    { from: "Kofi", text: "Design review notes are in the folder." },
  ])
</script>

<div class="w-full max-w-sm space-y-3">
  <Button
    size="sm"
    tone="outline"
    onclick={() => (messages = [...messages, { from: "Wren", text: "Another update just landed." }])}
  >
    Add message
  </Button>
  <ScrollArea stickToEnd type="auto" class="h-56 w-full">
    <ScrollAreaViewport role="log" aria-label="Messages">
      <ScrollAreaContent>
        <ul class="space-y-2">
          {#each messages as message, i (i)}
            <li class="rounded-md bg-elevated px-3 py-2 text-xs">
              <span class="font-medium text-fg">{message.from}</span>
              <span class="text-muted"> {message.text}</span>
            </li>
          {/each}
        </ul>
      </ScrollAreaContent>
    </ScrollAreaViewport>
    <ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
    <ScrollAreaScrollToEnd>Jump to latest</ScrollAreaScrollToEnd>
  </ScrollArea>
</div>
