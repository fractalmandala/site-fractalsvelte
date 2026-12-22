<script lang="ts">
  import {
    Autocomplete,
    AutocompleteLabel,
    AutocompleteInput,
    AutocompleteContent,
    AutocompleteList,
    AutocompleteItem,
    AutocompleteItemText,
    AutocompleteEmpty,
  } from "@fractaldesign/negentropy-ui/autocomplete"

  const tags = [
    { value: "feature", keywords: ["enhancement", "request"] },
    { value: "fix", keywords: ["bug", "patch"] },
    { value: "docs", keywords: ["documentation", "readme"] },
    { value: "performance", keywords: ["speed", "slow"] },
    { value: "security", keywords: ["vulnerability"] },
  ]
</script>

<div class="w-full max-w-72">
  <Autocomplete filter="startsWith">
    <AutocompleteLabel>Tag</AutocompleteLabel>
    <AutocompleteInput />
    <AutocompleteContent>
      <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
      <AutocompleteList>
        {#each tags as item (item.value)}
          <AutocompleteItem value={item.value} label={item.value} keywords={item.keywords}>
            <AutocompleteItemText />
            <span class="ms-auto text-xs text-faint">{item.keywords[0]}</span>
          </AutocompleteItem>
        {/each}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
</div>
