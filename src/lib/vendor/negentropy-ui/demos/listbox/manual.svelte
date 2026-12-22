<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIndicator } from "@fractaldesign/negentropy-ui/listbox"
  import { Check } from "@lucide/svelte"

  const frameworks = [
    { value: "next", label: "Next.js" },
    { value: "remix", label: "Remix" },
    { value: "astro", label: "Astro" },
    { value: "nuxt", label: "Nuxt" },
    { value: "sveltekit", label: "SvelteKit" },
  ]
</script>

<div class="flex w-full flex-col gap-4 sm:flex-row">
  <div class="w-full max-w-56">
    <Listbox activation="manual" aria-label="Framework">
      {#each frameworks as item (item.value)}
        <ListboxItem value={item.value}>
          {item.label}
          <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
        </ListboxItem>
      {/each}
    </Listbox>
  </div>
  <div class="w-full max-w-56">
    <Listbox deselectable defaultValue="astro" aria-label="Optional framework">
      {#each frameworks as item (item.value)}
        <ListboxItem value={item.value}>
          {item.label}
          <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
        </ListboxItem>
      {/each}
    </Listbox>
  </div>
</div>
