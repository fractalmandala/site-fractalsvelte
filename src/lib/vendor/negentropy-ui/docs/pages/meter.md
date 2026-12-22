<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import MeterBasic from "../../demos/meter/basic.svelte"
  import meterBasicRaw from "../../demos/meter/basic.svelte?raw"
  import MeterBounds from "../../demos/meter/bounds.svelte"
  import meterBoundsRaw from "../../demos/meter/bounds.svelte?raw"
  import MeterTones from "../../demos/meter/tones.svelte"
  import meterTonesRaw from "../../demos/meter/tones.svelte?raw"
  import MeterCustomValueLabel from "../../demos/meter/custom-value-label.svelte"
  import meterCustomValueLabelRaw from "../../demos/meter/custom-value-label.svelte?raw"
  import { toneRows, rootRows, labelRows, valueRows, trackRows, indicatorRows } from "../data/meter"

  const installCode = `import {
  Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator,
} from "@fractaldesign/negentropy-ui/meter"`

  const usageCode = `<script lang="ts">
  import {
    Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator,
  } from "@fractaldesign/negentropy-ui/meter"
<\/script>

<Meter value={68}>
  <MeterLabel>Storage used</MeterLabel>
  <MeterValue />
  <MeterTrack>
    <MeterIndicator />
  </MeterTrack>
</Meter>`
</script>

<DemoShow
  title="Basic"
  description="A reading of 68 on the default 0–100 scale."
  source={meterBasicRaw}
  component={MeterBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/meter`.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Pass the reading as `value` (required). The label names the meter, the value
part shows the formatted reading, and the indicator sets its own width as an
inline percentage of the track. The visible value is hidden from screen
readers, since the meter role already announces it.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Bounds"
  description="min and max set the range; the fill shows the position while the value stays as given."
  source={meterBoundsRaw}
  component={MeterBounds}
/>

<DemoShow
  title="Tones"
  description="tone on MeterIndicator picks the fill color from the semantic palette."
  source={meterTonesRaw}
  component={MeterTones}
/>

<DemoShow
  title="Custom value label"
  description="getValueLabel adds context for screen readers; the children snippet customizes the visible text."
  source={meterCustomValueLabelRaw}
  component={MeterCustomValueLabel}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="MeterIndicator tone" rows={toneRows} />

The meter has no state attributes: the reading lives in the `--meter-value` CSS
variable on the root (a percentage between min and max) and in the indicator's
inline width. Use `--meter-value` to position other content alongside the
reading. Set `dir="rtl"` on surrounding content to fill the track from the
right.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Meter (root)" rows={rootRows} />

<PropsTable caption="MeterLabel" rows={labelRows} />

<PropsTable caption="MeterValue" rows={valueRows} />

<PropsTable caption="MeterTrack" rows={trackRows} />

<PropsTable caption="MeterIndicator" rows={indicatorRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Exposes the `meter` role with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`, and the formatted value in its accessible description.
- Name it with `MeterLabel` or `aria-label` on the root.
- The visible `MeterValue` is hidden from screen readers to avoid reading the value twice.
- Use `getValueLabel` when the formatted value says too little, like "750 of 1000 requests, 75%".
- A value above the maximum reads as the maximum and fills the track; a meter always has a value, since there is no busy state. Use Progress for indeterminate work.
- Meter is read-only: pass a new `value` when the reading changes. It has no callbacks and no controller.

</Section>
