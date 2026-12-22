<script lang="ts">
  import {
    Drawer,
    DrawerTrigger,
    DrawerBackdrop,
    DrawerContent,
    DrawerTitle,
    DrawerDescription,
    DrawerClose,
  } from "@fractaldesign/negentropy-ui/drawer"

  const sides = [
    { side: "bottom", label: "Bottom" },
    { side: "top", label: "Top" },
    { side: "left", label: "Left" },
    { side: "right", label: "Right" },
  ] as const
</script>

{#each sides as { side, label } (side)}
  <Drawer {side} preventEdgeSwipe={side === "left" || side === "right"}>
    <DrawerTrigger tone="outline">{label}</DrawerTrigger>
    <DrawerBackdrop />
    <DrawerContent>
      <div class="flex flex-col gap-1">
        <DrawerTitle>From the {label.toLowerCase()}</DrawerTitle>
        <DrawerDescription>Drag it back toward that edge, press outside, or press Escape.</DrawerDescription>
      </div>
      <DrawerClose class="mt-auto">Close</DrawerClose>
    </DrawerContent>
  </Drawer>
{/each}
