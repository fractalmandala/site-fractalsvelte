<script lang="ts">
  import { Listbox, ListboxItem } from "@fractaldesign/negentropy-ui/listbox"

  const sizes = [
    { value: "xs", label: "XS", disabled: false },
    { value: "s", label: "S", disabled: false },
    { value: "m", label: "M", disabled: false },
    { value: "l", label: "L", disabled: false },
    { value: "xl", label: "XL", disabled: true },
  ]
</script>

<div class="w-full">
  <Listbox orientation="horizontal" loop={false} defaultValue="m" aria-label="Size">
    {#each sizes as size (size.value)}
      <ListboxItem value={size.value} disabled={size.disabled}>{size.label}</ListboxItem>
    {/each}
  </Listbox>
</div>
