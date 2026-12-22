<script lang="ts">
  import {
    Listbox,
    ListboxItem,
    ListboxItemIndicator,
    ListboxGroup,
    ListboxGroupLabel,
    ListboxSeparator,
  } from "@fractaldesign/negentropy-ui/listbox"
  import { Check } from "@lucide/svelte"

  const produce = [
    {
      label: "Fruits",
      items: [
        { value: "apple", label: "Apple" },
        { value: "banana", label: "Banana" },
        { value: "orange", label: "Orange" },
      ],
    },
    {
      label: "Vegetables",
      items: [
        { value: "carrot", label: "Carrot" },
        { value: "broccoli", label: "Broccoli" },
        { value: "spinach", label: "Spinach" },
      ],
    },
  ]
</script>

<div class="w-full max-w-64">
  <Listbox multiple defaultValue={["banana"]} aria-label="Produce">
    {#each produce as group, index (group.label)}
      {#if index > 0}
        <ListboxSeparator />
      {/if}
      <ListboxGroup>
        <ListboxGroupLabel>{group.label}</ListboxGroupLabel>
        {#each group.items as item (item.value)}
          <ListboxItem value={item.value}>
            {item.label}
            <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
          </ListboxItem>
        {/each}
      </ListboxGroup>
    {/each}
  </Listbox>
</div>
