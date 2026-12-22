<script lang="ts">
  import {
    Autocomplete,
    AutocompleteInput,
    AutocompleteContent,
    AutocompleteList,
    AutocompleteItem,
    AutocompleteItemIcon,
    AutocompleteEmpty,
  } from "@fractaldesign/negentropy-ui/autocomplete"
  import { Archive, Clock, File, Pencil, Reply, Star } from "@lucide/svelte"

  const mailSearches = [
    { value: "Starred", icon: Star, mirror: false },
    { value: "Drafts", icon: Pencil, mirror: false },
    { value: "Replies", icon: Reply, mirror: true },
    { value: "Attachments", icon: File, mirror: false },
    { value: "Archived", icon: Archive, mirror: false },
    { value: "Scheduled", icon: Clock, mirror: false },
  ]
</script>

<div class="w-full max-w-72">
  <Autocomplete>
    <AutocompleteInput type="search" aria-label="Search mail" />
    <AutocompleteContent>
      <AutocompleteEmpty>No searches found.</AutocompleteEmpty>
      <AutocompleteList>
        {#each mailSearches as item (item.value)}
          <AutocompleteItem value={item.value}>
            <AutocompleteItemIcon mirror={item.mirror}>
              <item.icon aria-hidden="true" />
            </AutocompleteItemIcon>
            {item.value}
          </AutocompleteItem>
        {/each}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
</div>
