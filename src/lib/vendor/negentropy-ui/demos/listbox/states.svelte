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

<div class="flex w-full max-w-64 flex-col gap-3">
  <Listbox defaultValue="astro" disabled aria-label="Framework, disabled">
    {#each frameworks as item (item.value)}
      <ListboxItem value={item.value}>
        {item.label}
        <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
      </ListboxItem>
    {/each}
  </Listbox>
  <Listbox defaultValue="astro" readOnly aria-label="Framework, read-only">
    {#each frameworks as item (item.value)}
      <ListboxItem value={item.value}>
        {item.label}
        <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
      </ListboxItem>
    {/each}
  </Listbox>
</div>
