<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import SliderBasic from "../../demos/slider/basic.svelte"
  import sliderBasicRaw from "../../demos/slider/basic.svelte?raw"
  import SliderRange from "../../demos/slider/range.svelte"
  import sliderRangeRaw from "../../demos/slider/range.svelte?raw"
  import SliderVertical from "../../demos/slider/vertical.svelte"
  import sliderVerticalRaw from "../../demos/slider/vertical.svelte?raw"
  import SliderControlled from "../../demos/slider/controlled.svelte"
  import sliderControlledRaw from "../../demos/slider/controlled.svelte?raw"
  import SliderFormatted from "../../demos/slider/formatted.svelte"
  import sliderFormattedRaw from "../../demos/slider/formatted.svelte?raw"
  import { orientationRows, rootRows, thumbRows, valueRows, partRows } from "../data/slider"

  const installCode = `import {
  Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb, SliderValue,
} from "@fractaldesign/negentropy-ui/slider"`

  const usageCode = `<script lang="ts">
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
  import {
    Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb, SliderValue,
  } from "@fractaldesign/negentropy-ui/slider"
<\/script>

<Field>
  <Slider defaultValue={75}>
    <div class="flex items-center justify-between">
      <FieldLabel>Volume</FieldLabel>
      <SliderValue />
    </div>
    <SliderControl>
      <SliderTrack>
        <SliderIndicator />
        <SliderThumb />
      </SliderTrack>
    </SliderControl>
  </Slider>
</Field>`
</script>

<DemoShow
  title="Basic"
  description="Drag the thumb, or focus it and use the arrow keys."
  source={sliderBasicRaw}
  component={SliderBasic}
/>

<Section id="installation" title="Installation">

Slider is part of Negentropy UI and wraps `@ui-sdk/svelte/slider`. Import the
parts you need from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Compose the control, track, indicator and one thumb per value. The primitive
positions the indicator and thumbs with inline percentages, so the track only
needs a size and a background. Name a single thumb with a `FieldLabel` or
`aria-label`; give each thumb of a range its own label.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Range"
  description="An array value renders one thumb per number; the indicator fills between them."
  source={sliderRangeRaw}
  component={SliderRange}
/>

<DemoShow
  title="Vertical"
  description="orientation='vertical' grows upward; the bottom is the minimum."
  source={sliderVerticalRaw}
  component={SliderVertical}
/>

<DemoShow
  title="Controlled"
  description="bind:value controls the slider from outside; Reset writes the state back."
  source={sliderControlledRaw}
  component={SliderControlled}
/>

<DemoShow
  title="Formatted"
  description="format takes Intl.NumberFormat options or a function; the value stays a plain number."
  source={sliderFormattedRaw}
  component={SliderFormatted}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="Slider orientation" rows={orientationRows} />

State attributes for styling: `data-orientation`, `data-disabled`,
`data-dragging`, `data-readonly`, `data-required`, and `data-index` on each
thumb.

CSS variables written by the primitive: `--slider-indicator-start` and
`--slider-indicator-size` on the indicator, and `--slider-thumb-position` on
each thumb, all percentages along the track. Use them for anything that should
follow the fill, like a bubble above a thumb. The thumb's hidden range input
takes focus, so draw the focus ring on the thumb with `:has(:focus-visible)`.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Slider (root)" rows={rootRows} />

<PropsTable caption="SliderThumb" rows={thumbRows} />

<PropsTable caption="SliderValue" rows={valueRows} />

<PropsTable caption="SliderControl / SliderTrack / SliderIndicator" rows={partRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA slider pattern, and the multi-thumb slider pattern for ranges. Each thumb is a native `<input type="range">` inside the thumb element, and the slider is a group around them.
- **ArrowRight/ArrowUp** step up, **ArrowLeft/ArrowDown** step down; directions flip in right-to-left.
- **PageUp/PageDown** and **Shift+arrow** move by `largeStep`; **Home/End** go to the bounds, or as far as a neighbouring thumb allows.
- **Tab** moves through the thumbs in order. The hidden input takes focus, so style the ring on the thumb with `:has(:focus-visible)`.
- Name a single thumb with a `FieldLabel` in a `Field` or `aria-label` on the thumb. In a range, label each thumb and name the group.
- A hidden input beside the slider submits the value under `name`; a range submits `"start/end"`. Form reset returns to `defaultValue`.
- `SliderValue` is not announced as it changes — the thumb already speaks its value.

</Section>
