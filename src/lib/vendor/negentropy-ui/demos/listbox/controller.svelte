<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIndicator, createListboxController } from "@fractaldesign/negentropy-ui/listbox"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Check } from "@lucide/svelte"

  const toppings = [
    { value: "basil", label: "Basil" },
    { value: "cheese", label: "Extra cheese" },
    { value: "mushroom", label: "Mushroom" },
    { value: "olive", label: "Olive" },
    { value: "onion", label: "Onion" },
    { value: "pepper", label: "Pepper" },
  ]

  const toppingController = createListboxController<string, true>()
  let controllerCount = $state(0)
</script>

<div class="flex w-full flex-col items-center gap-3">
  <div class="flex gap-2">
    <Button size="sm" tone="outline" onclick={() => toppingController.selectAll()}>Select all</Button>
    <Button size="sm" tone="outline" onclick={() => toppingController.clear()}>Clear</Button>
    <Button size="sm" tone="outline" onclick={() => toppingController.focus()}>Focus</Button>
  </div>
  <div class="w-full max-w-64">
    <Listbox
      multiple
      controller={toppingController}
      onValueChange={(value: string[]) => (controllerCount = value.length)}
      aria-label="Toppings"
    >
      {#each toppings as item (item.value)}
        <ListboxItem value={item.value}>
          {item.label}
          <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
        </ListboxItem>
      {/each}
    </Listbox>
  </div>
  <p class="text-sm text-muted">{controllerCount} selected</p>
</div>
