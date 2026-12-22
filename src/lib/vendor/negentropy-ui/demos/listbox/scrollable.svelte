<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIndicator } from "@fractaldesign/negentropy-ui/listbox"
  import { Check } from "@lucide/svelte"

  const timezones = Array.from({ length: 27 }, (_, index) => {
    const offset = index - 12
    const label = `UTC${offset < 0 ? "−" : "+"}${String(Math.abs(offset)).padStart(2, "0")}:00`
    return { value: `utc${offset}`, label }
  })

  let zoneFocus = $state("UTC+09:00")
</script>

<div class="flex w-full flex-col items-center gap-3">
  <div class="w-full max-w-64">
    <Listbox
      defaultValue="utc9"
      onHighlight={(value, details) => {
        if (value) {
          zoneFocus = `${timezones[details.index].label} (${details.index + 1} of ${timezones.length})`
        }
      }}
      aria-label="Time zone"
    >
      {#each timezones as zone, index (zone.value)}
        <ListboxItem value={zone.value} {index}>
          {zone.label}
          <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
        </ListboxItem>
      {/each}
    </Listbox>
  </div>
  <p class="text-sm text-muted">focused: {zoneFocus}</p>
</div>
