<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverTitle,
    PopoverDescription,
    PopoverClose,
    PopoverShortcut,
  } from "@fractaldesign/negentropy-ui/popover"
</script>

<Popover>
  <PopoverTrigger tone="outline" shortcut="mod+i">
    Details
    <PopoverShortcut />
  </PopoverTrigger>
  <PopoverContent>
    <div class="flex flex-col gap-1">
      <PopoverTitle>Details</PopoverTitle>
      <PopoverDescription>Press Cmd+I (Ctrl+I elsewhere) to open it from anywhere.</PopoverDescription>
    </div>
    <div class="flex justify-end"><PopoverClose>Close</PopoverClose></div>
  </PopoverContent>
</Popover>
