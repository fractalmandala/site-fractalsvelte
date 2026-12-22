<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ColorPickerBasic from "../../demos/color-picker/basic.svelte"
  import colorPickerBasicRaw from "../../demos/color-picker/basic.svelte?raw"
  import ColorPickerControlled from "../../demos/color-picker/controlled.svelte"
  import colorPickerControlledRaw from "../../demos/color-picker/controlled.svelte?raw"
  import ColorPickerChannels from "../../demos/color-picker/channels.svelte"
  import colorPickerChannelsRaw from "../../demos/color-picker/channels.svelte?raw"
  import ColorPickerOklch from "../../demos/color-picker/oklch.svelte"
  import colorPickerOklchRaw from "../../demos/color-picker/oklch.svelte?raw"
  import ColorPickerFormats from "../../demos/color-picker/formats.svelte"
  import colorPickerFormatsRaw from "../../demos/color-picker/formats.svelte?raw"
  import ColorPickerDisabled from "../../demos/color-picker/disabled.svelte"
  import colorPickerDisabledRaw from "../../demos/color-picker/disabled.svelte?raw"
  import ColorPickerReadonly from "../../demos/color-picker/readonly.svelte"
  import colorPickerReadonlyRaw from "../../demos/color-picker/readonly.svelte?raw"
  import { spaceRows, stateAttrRows, rootRows, areaRows, sliderRows, inputRows, swatchRows, reexportRows } from "../data/color-picker"

  const installCode = `import {
  ColorPicker, ColorPickerArea, ColorPickerAreaThumb,
  ColorPickerSlider, ColorPickerSliderThumb, ColorPickerInput,
} from "@fractaldesign/negentropy-ui/color-picker"`

  const usageCode = `<script lang="ts">
  import {
    ColorPicker, ColorPickerArea, ColorPickerAreaThumb,
    ColorPickerSlider, ColorPickerSliderThumb, ColorPickerInput,
  } from "@fractaldesign/negentropy-ui/color-picker"
<\/script>

<ColorPicker aria-label="Brand color" defaultValue="#0ea5e9">
  <ColorPickerArea>
    <ColorPickerAreaThumb />
  </ColorPickerArea>
  <ColorPickerSlider channel="hue">
    <ColorPickerSliderThumb />
  </ColorPickerSlider>
  <ColorPickerInput aria-label="Hex" />
</ColorPicker>`
</script>

<DemoShow
  title="Basic"
  description="Drag the area or a slider, pick a preset, or type a color like rebeccapurple and press Enter."
  source={colorPickerBasicRaw}
  component={ColorPickerBasic}
/>

<Section id="installation" title="Installation">

Color Picker is part of Negentropy UI and wraps `@ui-sdk/svelte/color-picker`. Install
and import the parts you need from the npm package. Every part is optional:

<CodeBlock code={installCode} lang="ts" />

The behavior comes from `@ui-sdk/core`, installed alongside `@ui-sdk/svelte`.
`createColorPickerController`, `formatColor` and `parseColor` are re-exported too.

</Section>

<Section id="usage" title="Usage">

Name the picker with `aria-label`, or put it in a Field whose label names it. Without
`defaultValue` it starts at black. The area edits two channels at once; each slider
edits one `channel`.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled"
  description="bind:value holds the color, a controller sets it from anywhere, and onValueCommit fires once per interaction."
  source={colorPickerControlledRaw}
  component={ColorPickerControlled}
/>

<DemoShow
  title="Presets and channel inputs"
  description="space='srgb' edits red, green and blue as numbers in their own units, 0 to 255."
  source={colorPickerChannelsRaw}
  component={ColorPickerChannels}
/>

<DemoShow
  title="OKLCH"
  description="The canvas paints chroma by lightness, leaving colors outside the gamut clear. Drag past the edge and let go."
  source={colorPickerOklchRaw}
  component={ColorPickerOklch}
/>

<DemoShow
  title="Formats"
  description="format writes the value another way in any space. Switching reformats the same color."
  source={colorPickerFormatsRaw}
  component={ColorPickerFormats}
/>

</Section>

<Section id="variants" title="Variants">

A picker has no visual variants of its own; its states and its color space are what
change. A disabled picker can't be focused or changed and submits nothing. A
read-only one stays focusable and submitted, but drags, keys and typing leave the
color alone.

<DemoShow
  title="Disabled"
  description="Every part is inert and the value isn't submitted."
  source={colorPickerDisabledRaw}
  component={ColorPickerDisabled}
/>

<DemoShow
  title="Read only"
  description="Focusable and submitted, but the color can't change."
  source={colorPickerReadonlyRaw}
  component={ColorPickerReadonly}
/>

<PropsTable caption="space — which channels the parts edit" rows={spaceRows} />

<PropsTable caption="State attributes for styling" rows={stateAttrRows} />

</Section>

<Section id="api" title="API reference">

Every part forwards native HTML attributes plus its `render` and `children` snippets,
which receive the part's state.

<PropsTable caption="ColorPicker (root)" rows={rootRows} />

<PropsTable caption="ColorPickerArea / ColorPickerAreaThumb / ColorPickerAreaCanvas" rows={areaRows} />

<PropsTable caption="ColorPickerSlider / ColorPickerSliderThumb" rows={sliderRows} />

<PropsTable caption="ColorPickerInput / ColorPickerChannelInput" rows={inputRows} />

<PropsTable caption="ColorPickerSwatch / ColorPickerSwatches / ColorPickerSwatchItem / ColorPickerEyeDropper" rows={swatchRows} />

<PropsTable caption="Re-exports" rows={reexportRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- No WAI-ARIA pattern covers a color picker, so it's built from ones that do: the picker is a `group`, the area's thumb and each slider's thumb follow the slider pattern, and the presets follow the listbox pattern.
- The area's thumb names both of its channels, like "Saturation and brightness", and each preset and the swatch are named by their color, like "vivid blue". Pass `aria-label` to name them in another language.
- **Arrow keys** move a thumb one step; on the area, Left/Right move across and Up/Down move up. **Shift** with an arrow moves ten steps.
- **Page Up/Page Down** move a tenth of the range; **Home/End** move to the start or end.
- **Enter** reads the text in the input or picks the focused preset; **Escape** puts the input's text back to the value.
- The presets are one tab stop, and the arrow keys move between them. Each key press commits, like the end of a drag.
- Give the picker an `aria-label`, or a Field label, and name the inputs and the eye dropper.

</Section>
