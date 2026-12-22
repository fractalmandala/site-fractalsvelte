<script lang="ts">
  import {
    Tooltip,
    TooltipTrigger,
    TooltipContent,
    TooltipArrow,
  } from "@fractaldesign/negentropy-ui/tooltip"
  import { Save } from "@lucide/svelte"

  const sides = ["top", "right", "bottom", "left"] as const
</script>

{#each sides as side (side)}
  <Tooltip>
    <TooltipTrigger tone="outline" size="icon" aria-label="Open {side}">
      <Save aria-hidden="true" />
    </TooltipTrigger>
    <TooltipContent {side} sideOffset={8}>
      <TooltipArrow />
      {side}
    </TooltipContent>
  </Tooltip>
{/each}
