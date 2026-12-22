<script lang="ts">
  import {
    Combobox,
    ComboboxLabel,
    ComboboxInput,
    ComboboxChips,
    ComboboxChip,
    ComboboxChipRemove,
    ComboboxChipsOverflow,
    ComboboxValue,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxItemIndicator,
    ComboboxEmpty,
  } from "@fractaldesign/negentropy-ui/combobox"
  import { Check, X } from "@lucide/svelte"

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
  <Combobox
    multiple
    defaultValue={["ar", "au", "br", "fr", "de"]}
    itemToLabel={countryLabel}
  >
    <ComboboxLabel>Countries</ComboboxLabel>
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
      <ComboboxChipsOverflow />
      <ComboboxInput aria-label="Add countries" />
    </ComboboxChips>
    <p class="text-xs text-muted">
      <ComboboxValue maxLabels={2} getMoreLabel={(count: number) => `${count} more`} />
    </p>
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
