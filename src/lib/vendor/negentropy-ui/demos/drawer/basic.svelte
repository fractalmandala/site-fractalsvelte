<script lang="ts">
  import {
    Drawer,
    DrawerTrigger,
    DrawerBackdrop,
    DrawerContent,
    DrawerTitle,
    DrawerDescription,
    DrawerClose,
    DrawerShortcut,
  } from "@fractaldesign/negentropy-ui/drawer"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Minus, Plus, SlidersHorizontal } from "@lucide/svelte"

  let calories = $state(350)
</script>

<Drawer>
  <DrawerTrigger shortcut="mod+shift+d">
    <SlidersHorizontal aria-hidden="true" />
    Move goal
    <DrawerShortcut />
  </DrawerTrigger>
  <DrawerBackdrop />
  <DrawerContent>
    <div aria-hidden="true" class="mx-auto h-1 w-9 rounded-full bg-line-strong"></div>
    <div class="flex flex-col gap-1">
      <DrawerTitle>Move goal</DrawerTitle>
      <DrawerDescription>Set your daily activity goal.</DrawerDescription>
    </div>
    <div class="flex items-center justify-between gap-4">
      <Button tone="outline" size="icon" aria-label="Decrease" disabled={calories <= 200} onclick={() => (calories -= 10)}>
        <Minus aria-hidden="true" />
      </Button>
      <div class="flex flex-col items-center">
        <span aria-live="polite" class="text-4xl font-semibold tabular-nums text-fg">{calories}</span>
        <span class="text-xs text-muted">Calories/day</span>
      </div>
      <Button tone="outline" size="icon" aria-label="Increase" disabled={calories >= 400} onclick={() => (calories += 10)}>
        <Plus aria-hidden="true" />
      </Button>
    </div>
    <div class="mt-auto flex flex-col gap-2">
      <DrawerClose value="submit">Submit</DrawerClose>
      <DrawerClose tone="outline">Cancel</DrawerClose>
    </div>
  </DrawerContent>
</Drawer>
