<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverTitle,
    PopoverDescription,
    PopoverClose,
  } from "@fractaldesign/negentropy-ui/popover"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let open = $state(false)
</script>

<div class="flex flex-col items-center gap-3">
  <Button tone="outline" onclick={() => (open = !open)}>Toggle from outside</Button>
  <p class="text-sm text-muted">open: <span class="text-fg">{open}</span></p>
</div>

<Popover bind:open>
  <PopoverContent>
    <div class="flex flex-col gap-1">
      <PopoverTitle>Controlled</PopoverTitle>
      <PopoverDescription>Open state lives in the parent. Escape and an outside press still close it.</PopoverDescription>
    </div>
    <div class="flex justify-end"><PopoverClose>Close</PopoverClose></div>
  </PopoverContent>
</Popover>
