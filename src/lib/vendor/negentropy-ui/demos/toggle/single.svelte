<script lang="ts">
  import { TextAlignStart, TextAlignCenter, TextAlignEnd } from "@lucide/svelte"
  import { Toggle, ToggleGroup, ToggleIcon } from "@fractaldesign/negentropy-ui/toggle"

  const alignments = [
    { value: "start", label: "Align start", icon: TextAlignStart, mirror: true },
    { value: "center", label: "Align center", icon: TextAlignCenter, mirror: false },
    { value: "end", label: "Align end", icon: TextAlignEnd, mirror: true },
  ]
</script>

<ToggleGroup defaultValue={["start"]} deselectable={false} aria-label="Text alignment">
  {#each alignments as item (item.value)}
    <Toggle value={item.value} tone="ghost" size="icon" aria-label={item.label}>
      <ToggleIcon mirror={item.mirror}><item.icon /></ToggleIcon>
    </Toggle>
  {/each}
</ToggleGroup>
