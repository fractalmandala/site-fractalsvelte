<script lang="ts">
  import {
    ScrollArea,
    ScrollAreaViewport,
    ScrollAreaContent,
    ScrollAreaScrollbar,
    ScrollAreaThumb,
  } from "@fractaldesign/negentropy-ui/scroll-area"

  const chips = [
    "Sand", "Clay", "Rust", "Moss", "Sage", "Fog",
    "Slate", "Ink", "Bone", "Ember", "Pine", "Dusk",
  ]
</script>

<ScrollArea type="auto" class="h-auto w-full max-w-md">
  <ScrollAreaViewport role="region" aria-label="Palette">
    <ScrollAreaContent>
      <div class="flex w-max gap-2">
        {#each chips as chip (chip)}
          <span class="rounded-full border border-line bg-elevated px-3 py-1 text-xs text-muted">{chip}</span>
        {/each}
      </div>
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar orientation="horizontal">
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
</ScrollArea>
