<script lang="ts">
  import {
    Combobox,
    ComboboxLabel,
    ComboboxInput,
    ComboboxTrigger,
    ComboboxChips,
    ComboboxChip,
    ComboboxChipRemove,
    ComboboxValue,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxItemIndicator,
    ComboboxEmpty,
  } from "@fractaldesign/negentropy-ui/combobox"
  import { Check, ChevronDown, X } from "@lucide/svelte"

  const frameworks = [
    { value: "next", label: "Next.js" },
    { value: "sveltekit", label: "SvelteKit" },
    { value: "nuxt", label: "Nuxt" },
    { value: "remix", label: "Remix" },
    { value: "astro", label: "Astro" },
    { value: "solidstart", label: "SolidStart" },
    { value: "qwik", label: "Qwik City" },
  ]

  const frameworkLabel = (value: string) =>
    frameworks.find((item) => item.value === value)?.label ?? value

  let picks = $state<string[]>(["next", "astro"])
</script>

<div class="w-full max-w-80">
  <Combobox multiple bind:value={picks} itemToLabel={frameworkLabel}>
    <ComboboxLabel>Frameworks</ComboboxLabel>
    <div class="flex items-start gap-2">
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
        <ComboboxInput aria-label="Add a framework" />
      </ComboboxChips>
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
