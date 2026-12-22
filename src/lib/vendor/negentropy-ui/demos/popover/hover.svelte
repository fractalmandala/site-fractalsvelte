<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverTitle,
    PopoverDescription,
  } from "@fractaldesign/negentropy-ui/popover"
  import { Info } from "@lucide/svelte"
</script>

<Popover openOnHover delay={150} closeDelay={200}>
  <PopoverTrigger tone="ghost">
    <Info aria-hidden="true" />
    Hover me
  </PopoverTrigger>
  <PopoverContent side="top" class="w-60">
    <div class="flex flex-col gap-1">
      <PopoverTitle>Open on hover</PopoverTitle>
      <PopoverDescription>
        Pressing still opens it, so keyboard and touch users can too. Opening on hover never moves focus.
      </PopoverDescription>
    </div>
  </PopoverContent>
</Popover>
