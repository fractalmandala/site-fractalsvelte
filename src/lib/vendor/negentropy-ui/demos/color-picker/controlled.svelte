<script lang="ts">
  import {
    ColorPicker,
    ColorPickerArea,
    ColorPickerAreaThumb,
    ColorPickerInput,
    ColorPickerSlider,
    ColorPickerSliderThumb,
    createColorPickerController,
  } from "@fractaldesign/negentropy-ui/color-picker"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const picker = createColorPickerController()
  let value = $state("#0ea5e9")
  let committed = $state("")
</script>

<div class="w-full max-w-sm space-y-3">
  <Button size="sm" tone="outline" onclick={() => picker.setValue("#663399")}>Use Purple</Button>
  <ColorPicker
    aria-label="Theme color"
    bind:value
    controller={picker}
    onValueCommit={(next, details) => (committed = `${next} (${details.reason})`)}
  >
    <ColorPickerArea>
      <ColorPickerAreaThumb />
    </ColorPickerArea>
    <ColorPickerSlider channel="hue">
      <ColorPickerSliderThumb />
    </ColorPickerSlider>
    <ColorPickerInput aria-label="Hex" />
  </ColorPicker>
  <p class="font-mono text-xs text-muted">value: {value}</p>
  <p class="font-mono text-xs text-faint">committed: {committed || "drag, then let go"}</p>
</div>
