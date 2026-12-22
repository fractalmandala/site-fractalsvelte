<script lang="ts">
  import {
    ColorPicker,
    ColorPickerArea,
    ColorPickerAreaThumb,
    ColorPickerInput,
    ColorPickerSlider,
    ColorPickerSliderThumb,
    formatColor,
    parseColor,
    type ColorFormat,
  } from "@fractaldesign/negentropy-ui/color-picker"

  const formats: { label: string; value: ColorFormat }[] = [
    { label: "Hex", value: "hex" },
    { label: "RGB", value: "srgb" },
    { label: "HSL", value: "hsl" },
    { label: "OKLCH", value: "oklch" },
  ]

  let format = $state<ColorFormat>("hex")
  let value = $state("#0ea5e9")

  function changeFormat(next: ColorFormat) {
    format = next
    value = formatColor(parseColor(value)!, next)
  }
</script>

<ColorPicker bind:value aria-label="Brand color" {format}>
  <ColorPickerArea>
    <ColorPickerAreaThumb />
  </ColorPickerArea>
  <ColorPickerSlider channel="hue">
    <ColorPickerSliderThumb />
  </ColorPickerSlider>
  <div class="flex items-center gap-2">
    <select
      aria-label="Format"
      class="rounded-md border border-line bg-surface px-2 py-1.5 text-sm text-fg"
      value={format}
      onchange={(event) => changeFormat(event.currentTarget.value as ColorFormat)}
    >
      {#each formats as option (option.value)}
        <option value={option.value}>{option.label}</option>
      {/each}
    </select>
    <ColorPickerInput aria-label="Color" />
  </div>
</ColorPicker>
