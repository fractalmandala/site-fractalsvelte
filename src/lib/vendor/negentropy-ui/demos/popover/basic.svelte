<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverTitle,
    PopoverDescription,
    PopoverClose,
  } from "@fractaldesign/negentropy-ui/popover"
  import { Share2 } from "@lucide/svelte"
</script>

<Popover>
  <PopoverTrigger>
    <Share2 aria-hidden="true" />
    Share
  </PopoverTrigger>
  <PopoverContent>
    <div class="flex flex-col gap-1">
      <PopoverTitle>Share this page</PopoverTitle>
      <PopoverDescription>Anyone with the link can view it.</PopoverDescription>
    </div>
    <div class="rounded-md border border-line bg-elevated px-3 py-2 font-mono text-xs text-muted">
      negentropy.ui/docs/popover
    </div>
    <div class="flex justify-end">
      <PopoverClose>Done</PopoverClose>
    </div>
  </PopoverContent>
</Popover>
