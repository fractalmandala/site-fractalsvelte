<script lang="ts">
  import {
    Select,
    SelectLabel,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
    SelectItemIndicator,
    SelectSelectAll,
    SelectSeparator,
  } from "@fractaldesign/negentropy-ui/select"
  import { Check, ChevronDown, Minus } from "@lucide/svelte"

  const languages = [
    { value: "en", label: "English" },
    { value: "fr", label: "French" },
    { value: "de", label: "German" },
    { value: "ja", label: "Japanese" },
    { value: "pt", label: "Portuguese" },
    { value: "es", label: "Spanish" },
  ]

  let langs = $state<string[]>(["en", "ja"])
</script>

<div class="w-full max-w-72">
  <Select multiple bind:value={langs}>
    <SelectLabel>Languages</SelectLabel>
    <SelectTrigger>
      <SelectValue maxLabels={2} />
      <ChevronDown aria-hidden="true" />
    </SelectTrigger>
    <SelectContent>
      <SelectSelectAll>
        {#snippet children(state)}
          Select all
          {#if state.checked}<Check aria-hidden="true" />{/if}
          {#if state.indeterminate}<Minus aria-hidden="true" />{/if}
        {/snippet}
      </SelectSelectAll>
      <SelectSeparator />
      {#each languages as language (language.value)}
        <SelectItem value={language.value}>
          {language.label}
          <SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator>
        </SelectItem>
      {/each}
    </SelectContent>
  </Select>
</div>
