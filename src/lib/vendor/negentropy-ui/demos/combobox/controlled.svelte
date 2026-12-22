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
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Check, ChevronDown } from "@lucide/svelte"

  const countries = [
    { value: "ar", label: "Argentina" },
    { value: "au", label: "Australia" },
    { value: "br", label: "Brazil" },
    { value: "fr", label: "France" },
    { value: "de", label: "Germany" },
    { value: "jp", label: "Japan" },
  ]

  const countryLabel = (value: string) =>
    countries.find((item) => item.value === value)?.label ?? value

  let country = $state<string | null>("fr")
  let query = $state("France")
  let open = $state(false)
</script>

<div class="flex w-full flex-col items-center gap-4">
  <div class="flex gap-2">
    <Button size="sm" tone="outline" onclick={() => (country = "jp")}>Choose Japan</Button>
    <Button size="sm" tone="outline" onclick={() => (open = !open)}>Toggle list</Button>
  </div>
  <div class="w-full max-w-72">
    <Combobox bind:value={country} bind:query bind:open itemToLabel={countryLabel}>
      <ComboboxLabel>Country</ComboboxLabel>
      <div class="flex items-center gap-2">
        <ComboboxInput aria-label="Search countries" />
        <ComboboxTrigger aria-label="Show countries">
          <ChevronDown aria-hidden="true" />
        </ComboboxTrigger>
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
  </div>
  <p class="text-sm text-muted">value: {country ?? "null"} · query: {query} · open: {open}</p>
</div>
