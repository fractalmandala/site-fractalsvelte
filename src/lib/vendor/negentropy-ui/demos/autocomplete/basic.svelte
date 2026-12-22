<script lang="ts">
  import {
    Autocomplete,
    AutocompleteLabel,
    AutocompleteInput,
    AutocompleteContent,
    AutocompleteList,
    AutocompleteItem,
    AutocompleteEmpty,
  } from "@fractaldesign/negentropy-ui/autocomplete"

  const fruits = ["Apple", "Apricot", "Avocado", "Banana", "Blueberry", "Mango", "Peach"]
</script>

<div class="w-full max-w-72">
  <Autocomplete>
    <AutocompleteLabel>Favorite fruit</AutocompleteLabel>
    <AutocompleteInput />
    <AutocompleteContent>
      <AutocompleteEmpty>No fruits found.</AutocompleteEmpty>
      <AutocompleteList>
        {#each fruits as item (item)}
          <AutocompleteItem value={item}>{item}</AutocompleteItem>
        {/each}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
</div>
