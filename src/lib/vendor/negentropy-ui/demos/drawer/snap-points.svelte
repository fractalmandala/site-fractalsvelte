<script lang="ts">
  import {
    Drawer,
    DrawerTrigger,
    DrawerBackdrop,
    DrawerContent,
    DrawerHandle,
    DrawerTitle,
    DrawerDescription,
  } from "@fractaldesign/negentropy-ui/drawer"

  const places = [
    { name: "Blue Bottle Coffee", detail: "Coffee · 0.2 mi" },
    { name: "Tartine Bakery", detail: "Bakery · 0.4 mi" },
    { name: "Dolores Park", detail: "Park · 0.5 mi" },
    { name: "Ritual Coffee Roasters", detail: "Coffee · 0.7 mi" },
    { name: "Alamo Square", detail: "Park · 1.1 mi" },
    { name: "Ferry Building", detail: "Market · 2.3 mi" },
    { name: "Coit Tower", detail: "Landmark · 2.9 mi" },
    { name: "Lands End", detail: "Trail · 5.4 mi" },
  ]
</script>

<Drawer snapPoints={[0.25, 0.5, 1]} defaultSnapPoint={0.5} expandOnScroll>
  <DrawerTrigger>Find a place</DrawerTrigger>
  <DrawerBackdrop />
  <DrawerContent>
    <DrawerHandle aria-label="Resize" />
    <div class="flex flex-col gap-1">
      <DrawerTitle>Places nearby</DrawerTitle>
      <DrawerDescription>Drag the sheet, or press the handle, to see more.</DrawerDescription>
    </div>
    <div class="min-h-0 flex-1 overflow-y-auto">
      <ul class="flex flex-col">
        {#each places as place (place.name)}
          <li class="flex flex-col gap-0.5 border-b border-line py-2.5 last:border-0">
            <span class="text-sm text-fg">{place.name}</span>
            <span class="text-xs text-muted">{place.detail}</span>
          </li>
        {/each}
      </ul>
    </div>
  </DrawerContent>
</Drawer>
