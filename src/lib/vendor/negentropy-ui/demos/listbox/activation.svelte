<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIcon } from "@fractaldesign/negentropy-ui/listbox"
  import { File } from "@lucide/svelte"

  const files = [
    { value: "readme", label: "README.md" },
    { value: "package", label: "package.json" },
    { value: "tsconfig", label: "tsconfig.json" },
    { value: "index", label: "index.ts" },
    { value: "styles", label: "styles.css" },
    { value: "logo", label: "logo.svg" },
  ]
</script>

<div class="w-full max-w-64">
  <Listbox multiple activation="automatic" defaultValue={["readme"]} aria-label="Files">
    {#each files as file (file.value)}
      <ListboxItem value={file.value}>
        <ListboxItemIcon><File aria-hidden="true" /></ListboxItemIcon>
        {file.label}
      </ListboxItem>
    {/each}
  </Listbox>
</div>
