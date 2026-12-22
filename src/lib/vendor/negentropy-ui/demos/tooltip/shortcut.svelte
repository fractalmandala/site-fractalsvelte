<script lang="ts">
  import {
    Tooltip,
    TooltipTrigger,
    TooltipContent,
    TooltipShortcut,
  } from "@fractaldesign/negentropy-ui/tooltip"
  import { Save } from "@lucide/svelte"
</script>

<Tooltip shortcut="mod+s">
  <TooltipTrigger tone="outline">
    <Save aria-hidden="true" />
    Save
  </TooltipTrigger>
  <TooltipContent>
    Save changes
    <TooltipShortcut />
  </TooltipContent>
</Tooltip>
