<script lang="ts">
  import {
    ScrollArea,
    ScrollAreaViewport,
    ScrollAreaContent,
    ScrollAreaScrollbar,
    ScrollAreaThumb,
    createScrollAreaController,
  } from "@fractaldesign/negentropy-ui/scroll-area"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const tags = Array.from({ length: 30 }, (_, i) => "v1.2.0-beta." + (30 - i))

  const controller = createScrollAreaController()
</script>

<div class="w-full max-w-xs space-y-3">
  <div class="flex gap-2">
    <Button size="sm" tone="outline" onclick={() => controller.scrollToStart({ behavior: "smooth" })}>
      Back to top
    </Button>
    <Button size="sm" tone="outline" onclick={() => controller.scrollToEnd({ behavior: "smooth" })}>
      Jump to end
    </Button>
  </div>
  <ScrollArea {controller} class="h-56 w-full">
    <ScrollAreaViewport role="region" aria-label="Tags">
      <ScrollAreaContent>
        <ul class="divide-y divide-line">
          {#each tags as tag (tag)}
            <li class="py-1.5 font-mono text-xs">{tag}</li>
          {/each}
        </ul>
      </ScrollAreaContent>
    </ScrollAreaViewport>
    <ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
  </ScrollArea>
</div>
