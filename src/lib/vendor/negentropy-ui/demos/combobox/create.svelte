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
    ComboboxItemIndicator,
    ComboboxCreate,
  } from "@fractaldesign/negentropy-ui/combobox"
  import { Check, LoaderCircle, Plus, X } from "@lucide/svelte"

  let tagOptions = $state(["Bug", "Feature", "Documentation", "Design"])
  let tags = $state<string[]>(["Bug"])

  function createTag(query: string) {
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (query.length > 20) {
          reject(new Error("Labels are 20 characters at most."))
          return
        }
        tagOptions = [...tagOptions, query]
        tags = [...tags, query]
        resolve()
      }, 600)
    })
  }
</script>

<div class="w-full max-w-80">
  <Combobox multiple bind:value={tags}>
    <ComboboxLabel>Labels</ComboboxLabel>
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
      <ComboboxInput aria-label="Add or create a label" />
    </ComboboxChips>
    <ComboboxContent>
      <ComboboxList>
        {#each tagOptions as label (label)}
          <ComboboxItem value={label}>
            {label}
            <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
          </ComboboxItem>
        {/each}
        <ComboboxCreate minLength={2} onCreate={createTag}>
          {#snippet children(state)}
            {#if state.pending}
              <LoaderCircle aria-hidden="true" class="animate-spin" />
              Creating “{state.query}”…
            {:else}
              <Plus aria-hidden="true" />
              Create “{state.query}”
              {#if state.error}<span class="text-danger">{(state.error as Error).message}</span>{/if}
            {/if}
          {/snippet}
        </ComboboxCreate>
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</div>
