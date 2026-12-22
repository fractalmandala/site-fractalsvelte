<script lang="ts">
  import {
    ColorPicker,
    ColorPickerArea,
    ColorPickerAreaCanvas,
    ColorPickerAreaThumb,
    ColorPickerInput,
    ColorPickerSlider,
    ColorPickerSliderThumb,
    ColorPickerSwatch,
  } from "@fractaldesign/negentropy-ui/color-picker"
</script>

<ColorPicker aria-label="Accent" space="oklch" defaultValue="oklch(0.62 0.19 259)">
  <ColorPickerArea>
    <ColorPickerAreaCanvas />
    <ColorPickerAreaThumb />
  </ColorPickerArea>
  <ColorPickerSlider channel="hue">
    <ColorPickerSliderThumb />
  </ColorPickerSlider>
  <ColorPickerSlider channel="alpha">
    <ColorPickerSliderThumb />
  </ColorPickerSlider>
  <div class="flex items-center gap-2">
    <ColorPickerSwatch />
    <ColorPickerInput aria-label="OKLCH" />
  </div>
</ColorPicker>
