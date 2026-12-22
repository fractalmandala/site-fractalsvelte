<script lang="ts">
  import {
    Drawer,
    DrawerBackdrop,
    DrawerContent,
    DrawerHandle,
    DrawerTitle,
    DrawerDescription,
    DrawerClose,
    type SnapPoint,
  } from "@fractaldesign/negentropy-ui/drawer"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let open = $state(false)
  let snapPoint = $state<SnapPoint | null>(0.5)
</script>

<div class="flex flex-col items-center gap-3">
  <Button tone="outline" onclick={() => (open = true)}>Open from outside</Button>
  <p class="text-sm text-muted">
    open: <span class="text-fg">{open}</span> · snap point: <span class="text-fg">{snapPoint}</span>
  </p>
</div>

<Drawer bind:open bind:snapPoint snapPoints={[0.25, 0.5, 1]}>
  <DrawerBackdrop />
  <DrawerContent>
    <DrawerHandle aria-label="Resize" />
    <div class="flex flex-col gap-1">
      <DrawerTitle>Controlled</DrawerTitle>
      <DrawerDescription>Both the open state and the resting point live in the parent.</DrawerDescription>
    </div>
    <DrawerClose class="mt-auto">Close</DrawerClose>
  </DrawerContent>
</Drawer>
