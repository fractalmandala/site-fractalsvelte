<script lang="ts">
  import {
    ScrollArea,
    ScrollAreaViewport,
    ScrollAreaContent,
    ScrollAreaScrollbar,
    ScrollAreaThumb,
  } from "@fractaldesign/negentropy-ui/scroll-area"

  const tags = Array.from({ length: 30 }, (_, i) => "v1.2.0-beta." + (30 - i))
</script>

<ScrollArea class="h-64 w-full max-w-xs">
  <ScrollAreaViewport role="region" aria-label="Tags">
    <ScrollAreaContent>
      <ul class="divide-y divide-line">
        {#each tags as tag (tag)}
          <li class="py-1.5 font-mono text-xs">{tag}</li>
        {/each}
      </ul>
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar>
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
</ScrollArea>
