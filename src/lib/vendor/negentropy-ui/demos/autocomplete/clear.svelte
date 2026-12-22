<script lang="ts">
  import {
    Autocomplete,
    AutocompleteLabel,
    AutocompleteInput,
    AutocompleteTrigger,
    AutocompleteClear,
    AutocompleteContent,
    AutocompleteList,
    AutocompleteItem,
    AutocompleteEmpty,
    AutocompleteArrow,
  } from "@fractaldesign/negentropy-ui/autocomplete"
  import { ChevronDown, X } from "@lucide/svelte"

  const fruits = [
    "Apple",
    "Apricot",
    "Avocado",
    "Banana",
    "Blackberry",
    "Blueberry",
    "Cherry",
    "Grape",
    "Lemon",
    "Mango",
    "Orange",
    "Peach",
    "Pear",
    "Pineapple",
    "Strawberry",
  ]
</script>

<div class="w-full max-w-72">
  <Autocomplete defaultValue="Mango">
    <AutocompleteLabel>Fruit</AutocompleteLabel>
    <div class="flex items-center gap-2">
      <AutocompleteInput />
      <AutocompleteClear aria-label="Clear fruit"><X aria-hidden="true" /></AutocompleteClear>
      <AutocompleteTrigger aria-label="Show fruits"><ChevronDown aria-hidden="true" /></AutocompleteTrigger>
    </div>
    <AutocompleteContent align="end" sideOffset={8}>
      <AutocompleteArrow />
      <AutocompleteEmpty>No fruits found.</AutocompleteEmpty>
      <AutocompleteList>
        {#each fruits as item (item)}
          <AutocompleteItem value={item}>{item}</AutocompleteItem>
        {/each}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
</div>
