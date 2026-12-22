<script lang="ts">
  import {
    Combobox,
    ComboboxLabel,
    ComboboxInput,
    ComboboxChips,
    ComboboxChip,
    ComboboxChipRemove,
    ComboboxValue,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxItemText,
    ComboboxItemIndicator,
    ComboboxGroup,
    ComboboxGroupLabel,
    ComboboxSeparator,
    ComboboxEmpty,
    ComboboxSelectAll,
  } from "@fractaldesign/negentropy-ui/combobox"
  import { Check, Minus, X } from "@lucide/svelte"

  const timezones = [
    {
      label: "Americas",
      items: [
        { value: "America/New_York", label: "New York" },
        { value: "America/Chicago", label: "Chicago" },
        { value: "America/Los_Angeles", label: "Los Angeles" },
      ],
    },
    {
      label: "Europe",
      items: [
        { value: "Europe/London", label: "London" },
        { value: "Europe/Paris", label: "Paris" },
        { value: "Europe/Berlin", label: "Berlin" },
      ],
    },
    {
      label: "Asia Pacific",
      items: [
        { value: "Asia/Tokyo", label: "Tokyo" },
        { value: "Asia/Singapore", label: "Singapore" },
        { value: "Australia/Sydney", label: "Sydney" },
      ],
    },
  ]

  let zones = $state<string[]>(["Europe/Paris"])
</script>

<div class="w-full max-w-80">
  <Combobox multiple bind:value={zones}>
    <ComboboxLabel>Timezones</ComboboxLabel>
    <ComboboxChips>
      <ComboboxValue>
        {#snippet children(state)}
          {#each state.value as string[] as value, index (value)}
            <ComboboxChip {value}>
              {state.labels[index]}
              <ComboboxChipRemove aria-label={`Remove ${state.labels[index]}`}>
                <X aria-hidden="true" />
              </ComboboxChipRemove>
            </ComboboxChip>
          {/each}
        {/snippet}
      </ComboboxValue>
      <ComboboxInput aria-label="Add timezones" />
    </ComboboxChips>
    <ComboboxContent>
      <ComboboxEmpty>No cities found.</ComboboxEmpty>
      <ComboboxList>
        <ComboboxSelectAll>
          {#snippet children(state)}
            Select all
            {#if state.checked}<Check aria-hidden="true" />{/if}
            {#if state.indeterminate}<Minus aria-hidden="true" />{/if}
          {/snippet}
        </ComboboxSelectAll>
        <ComboboxSeparator />
        {#each timezones as group (group.label)}
          <ComboboxGroup>
            <ComboboxGroupLabel>{group.label}</ComboboxGroupLabel>
            {#each group.items as item (item.value)}
              <ComboboxItem value={item.value} label={item.label}>
                <ComboboxItemText />
                <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
              </ComboboxItem>
            {/each}
          </ComboboxGroup>
        {/each}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</div>
