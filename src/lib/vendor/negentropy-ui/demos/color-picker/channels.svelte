<script lang="ts">
  import {
    ColorPicker,
    ColorPickerChannelInput,
    ColorPickerEyeDropper,
    ColorPickerSwatches,
    ColorPickerSwatchItem,
  } from "@fractaldesign/negentropy-ui/color-picker"
  import { Pipette } from "@lucide/svelte"

  const presets = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#0ea5e9",
    "#6366f1",
    "#a855f7",
    "#ec4899",
  ]
</script>

<ColorPicker aria-label="Label color" space="srgb" format="hex" defaultValue="#0ea5e9">
  <ColorPickerSwatches aria-label="Presets">
    {#each presets as preset (preset)}
      <ColorPickerSwatchItem value={preset} />
    {/each}
  </ColorPickerSwatches>
  <div class="flex items-center gap-2">
    <ColorPickerChannelInput channel="red" aria-label="Red" />
    <ColorPickerChannelInput channel="green" aria-label="Green" />
    <ColorPickerChannelInput channel="blue" aria-label="Blue" />
    <ColorPickerEyeDropper aria-label="Pick from screen">
      <Pipette aria-hidden="true" />
    </ColorPickerEyeDropper>
  </div>
</ColorPicker>
