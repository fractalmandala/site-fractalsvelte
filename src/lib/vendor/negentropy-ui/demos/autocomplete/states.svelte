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

<div class="flex w-full max-w-72 flex-col gap-3">
  <Autocomplete defaultValue="Mango" disabled>
    <AutocompleteLabel>Disabled</AutocompleteLabel>
    <AutocompleteInput />
    <AutocompleteContent>
      <AutocompleteList>
        <AutocompleteItem value="Mango">Mango</AutocompleteItem>
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>

  <Autocomplete defaultValue="Mango" readOnly>
    <AutocompleteLabel>Read-only</AutocompleteLabel>
    <AutocompleteInput />
    <AutocompleteContent>
      <AutocompleteList>
        <AutocompleteItem value="Mango">Mango</AutocompleteItem>
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>

  <Autocomplete required name="fruit">
    <AutocompleteLabel>Required</AutocompleteLabel>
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
