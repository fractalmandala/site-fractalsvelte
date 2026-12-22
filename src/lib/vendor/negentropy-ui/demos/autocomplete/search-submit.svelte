<script lang="ts">
  import {
    Autocomplete,
    AutocompleteInput,
    AutocompleteContent,
    AutocompleteList,
    AutocompleteItem,
    AutocompleteEmpty,
  } from "@fractaldesign/negentropy-ui/autocomplete"

  const recent = ["react hooks", "tailwind grid", "web components", "vue v-model"]

  let searched = $state("")
</script>

<div class="flex w-full flex-col items-center gap-3">
  <form role="search" class="w-full max-w-72" onsubmit={(event) => event.preventDefault()}>
    <Autocomplete submitOnSelect name="q" onSubmit={(text) => (searched = text)}>
      <AutocompleteInput type="search" aria-label="Search" />
      <AutocompleteContent>
        <AutocompleteEmpty>No results.</AutocompleteEmpty>
        <AutocompleteList>
          {#each recent as item (item)}
            <AutocompleteItem value={item}>{item}</AutocompleteItem>
          {/each}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  </form>
  <p class="text-sm text-muted">Last search: {searched || "none yet"}</p>
</div>
