<script lang="ts">
  import {
    Autocomplete,
    AutocompleteInput,
    AutocompleteContent,
    AutocompleteList,
    AutocompleteEmpty,
  } from "@fractaldesign/negentropy-ui/autocomplete"

  const recent = ["react hooks", "tailwind grid", "web components", "vue v-model"]
  const topics = [...recent, "react server components", "tailwind colors", "vue router"]
  const recentSearches = [{ type: "group" as const, label: "Recent searches", items: recent }]
</script>

<div class="w-full max-w-72">
  <Autocomplete items={topics} emptyItems={recentSearches} openOnFocus>
    <AutocompleteInput type="search" aria-label="Search docs" />
    <AutocompleteContent>
      <AutocompleteEmpty>No topics found.</AutocompleteEmpty>
      <AutocompleteList />
    </AutocompleteContent>
  </Autocomplete>
</div>
