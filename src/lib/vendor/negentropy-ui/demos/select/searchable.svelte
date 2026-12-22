<script lang="ts">
  import {
    Select,
    SelectLabel,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectList,
    SelectItem,
    SelectItemText,
    SelectItemIndicator,
    SelectGroup,
    SelectGroupLabel,
    SelectInput,
    SelectEmpty,
  } from "@fractaldesign/negentropy-ui/select"
  import { Check, ChevronDown } from "@lucide/svelte"

  const regions = [
    {
      label: "Americas",
      items: [
        { value: "br", label: "Brazil" },
        { value: "ca", label: "Canada" },
        { value: "mx", label: "Mexico" },
      ],
    },
    {
      label: "Europe",
      items: [
        { value: "fr", label: "France" },
        { value: "de", label: "Germany" },
        { value: "es", label: "Spain" },
      ],
    },
    {
      label: "Asia Pacific",
      items: [
        { value: "au", label: "Australia" },
        { value: "jp", label: "Japan" },
        { value: "sg", label: "Singapore" },
      ],
    },
  ]
</script>

<div class="w-full max-w-72">
  <Select>
    <SelectLabel>Country</SelectLabel>
    <SelectTrigger>
      <SelectValue>
        {#snippet children(state)}
          {state.label || "Select a country"}
        {/snippet}
      </SelectValue>
      <ChevronDown aria-hidden="true" />
    </SelectTrigger>
    <SelectContent>
      <SelectInput aria-label="Search countries" />
      <SelectEmpty>No countries found.</SelectEmpty>
      <SelectList>
        {#each regions as group (group.label)}
          <SelectGroup>
            <SelectGroupLabel>{group.label}</SelectGroupLabel>
            {#each group.items as country (country.value)}
              <SelectItem value={country.value} label={country.label}>
                <SelectItemText />
                <SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator>
              </SelectItem>
            {/each}
          </SelectGroup>
        {/each}
      </SelectList>
    </SelectContent>
  </Select>
</div>
