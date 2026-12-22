<script lang="ts">
  import {
    Combobox,
    ComboboxLabel,
    ComboboxInput,
    ComboboxClear,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxItemIndicator,
    ComboboxEmpty,
  } from "@fractaldesign/negentropy-ui/combobox"
  import { Check, X } from "@lucide/svelte"

  const frameworks = [
    { value: "next", label: "Next.js" },
    { value: "sveltekit", label: "SvelteKit" },
    { value: "nuxt", label: "Nuxt" },
    { value: "remix", label: "Remix" },
    { value: "astro", label: "Astro" },
    { value: "solidstart", label: "SolidStart" },
    { value: "qwik", label: "Qwik City" },
  ]

  const countries = [
    { value: "ar", label: "Argentina" },
    { value: "au", label: "Australia" },
    { value: "br", label: "Brazil" },
    { value: "fr", label: "France" },
    { value: "de", label: "Germany" },
    { value: "jp", label: "Japan" },
  ]

  const frameworkLabel = (value: string) =>
    frameworks.find((item) => item.value === value)?.label ?? value

  const countryLabel = (value: string) =>
    countries.find((item) => item.value === value)?.label ?? value
</script>

<div class="flex w-full max-w-72 flex-col gap-3">
  <Combobox defaultValue="fr" itemToLabel={countryLabel} disabled>
    <ComboboxLabel>Billing country</ComboboxLabel>
    <ComboboxInput aria-label="Billing country" />
    <ComboboxContent>
      <ComboboxList>
        <ComboboxItem value="fr" label="France">France</ComboboxItem>
      </ComboboxList>
    </ComboboxContent>
  </Combobox>

  <Combobox defaultValue="fr" itemToLabel={countryLabel} readOnly>
    <ComboboxLabel>Shipping from</ComboboxLabel>
    <ComboboxInput aria-label="Shipping from" />
    <ComboboxContent>
      <ComboboxList>
        <ComboboxItem value="fr" label="France">France</ComboboxItem>
      </ComboboxList>
    </ComboboxContent>
  </Combobox>

  <Combobox defaultValue="fr" itemToLabel={countryLabel}>
    <ComboboxLabel>Shipping to</ComboboxLabel>
    <div class="flex items-center gap-2">
      <ComboboxInput aria-label="Search countries" />
      <ComboboxClear aria-label="Clear country"><X aria-hidden="true" /></ComboboxClear>
    </div>
    <ComboboxContent>
      <ComboboxEmpty>No countries found.</ComboboxEmpty>
      <ComboboxList>
        {#each countries as item (item.value)}
          <ComboboxItem value={item.value} label={item.label}>
            {item.label}
            <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
          </ComboboxItem>
        {/each}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>

  <Combobox multiple maxSelected={2} itemToLabel={frameworkLabel}>
    <ComboboxLabel>Up to two frameworks</ComboboxLabel>
    <ComboboxInput aria-label="Add frameworks" />
    <ComboboxContent>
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
