<script lang="ts">
  import {
    Combobox,
    ComboboxLabel,
    ComboboxInput,
    ComboboxTrigger,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxItemIndicator,
    ComboboxEmpty,
  } from "@fractaldesign/negentropy-ui/combobox"
  import { Check, ChevronDown } from "@lucide/svelte"

  const frameworks = [
    { value: "next", label: "Next.js" },
    { value: "sveltekit", label: "SvelteKit" },
    { value: "nuxt", label: "Nuxt" },
    { value: "astro", label: "Astro" },
  ]
</script>

<div class="w-full max-w-72">
  <Combobox>
    <ComboboxLabel>Framework</ComboboxLabel>
    <div class="flex items-center gap-2">
      <ComboboxInput aria-label="Search frameworks" />
      <ComboboxTrigger aria-label="Show frameworks">
        <ChevronDown aria-hidden="true" />
      </ComboboxTrigger>
    </div>
    <ComboboxContent>
      <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
      <ComboboxList>
        {#each frameworks as item (item.value)}
          <ComboboxItem value={item.value} label={item.label}>
            {item.label}
            <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
          </ComboboxItem>
        {/each}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</div>
