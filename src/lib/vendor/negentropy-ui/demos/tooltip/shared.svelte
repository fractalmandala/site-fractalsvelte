<script lang="ts">
  import {
    Tooltip,
    TooltipTrigger,
    TooltipContent,
    createTooltipController,
  } from "@fractaldesign/negentropy-ui/tooltip"
  import { Bold, Italic, Underline } from "@lucide/svelte"

  const formats = [
    { icon: Bold, label: "Bold" },
    { icon: Italic, label: "Italic" },
    { icon: Underline, label: "Underline" },
  ]

  const formatTip = createTooltipController<string>()
</script>

<div class="flex items-center gap-1" role="group" aria-label="Formatting">
  {#each formats as format (format.label)}
    <TooltipTrigger
      controller={formatTip}
      payload={format.label}
      tone="ghost"
      size="icon"
      aria-label={format.label}
    >
      <format.icon aria-hidden="true" />
    </TooltipTrigger>
  {/each}
  <Tooltip controller={formatTip}>
    <TooltipContent>
      {#snippet children(state)}{state.payload as string}{/snippet}
    </TooltipContent>
  </Tooltip>
</div>
