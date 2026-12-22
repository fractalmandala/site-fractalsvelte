<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIndicator } from "@fractaldesign/negentropy-ui/listbox"
  import { Check } from "@lucide/svelte"

  const toppings = [
    { value: "basil", label: "Basil" },
    { value: "cheese", label: "Extra cheese" },
    { value: "mushroom", label: "Mushroom" },
    { value: "olive", label: "Olive" },
    { value: "onion", label: "Onion" },
    { value: "pepper", label: "Pepper" },
  ]

  let picked = $state<string[]>(["cheese", "onion"])
</script>

<div class="flex w-full flex-col items-center gap-3">
  <div class="w-full max-w-64">
    <Listbox multiple bind:value={picked} aria-label="Toppings">
      {#each toppings as item (item.value)}
        <ListboxItem value={item.value}>
          {item.label}
          <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
        </ListboxItem>
      {/each}
    </Listbox>
  </div>
  <p class="text-sm text-muted">{picked.length} selected: {picked.join(", ") || "none"}</p>
</div>
