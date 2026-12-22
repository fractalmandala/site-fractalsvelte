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
    ComboboxArrow,
  } from "@fractaldesign/negentropy-ui/combobox"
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
</script>

<div class="w-full max-w-72">
  <Combobox defaultValue="fr" itemToLabel={countryLabel}>
    <ComboboxLabel>Country</ComboboxLabel>
    <div class="flex items-center gap-2">
      <ComboboxInput aria-label="Search countries" />
      <ComboboxTrigger aria-label="Show countries">
        <ChevronDown aria-hidden="true" />
      </ComboboxTrigger>
    </div>
    <ComboboxContent side="top" align="end" sideOffset={8}>
      <ComboboxArrow />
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
