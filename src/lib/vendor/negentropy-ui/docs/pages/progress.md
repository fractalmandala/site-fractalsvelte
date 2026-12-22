<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ProgressBasic from "../../demos/progress/basic.svelte"
  import progressBasicRaw from "../../demos/progress/basic.svelte?raw"
  import ProgressAdvancingATask from "../../demos/progress/advancing-a-task.svelte"
  import progressAdvancingATaskRaw from "../../demos/progress/advancing-a-task.svelte?raw"
  import ProgressIndeterminate from "../../demos/progress/indeterminate.svelte"
  import progressIndeterminateRaw from "../../demos/progress/indeterminate.svelte?raw"
  import ProgressSizes from "../../demos/progress/sizes.svelte"
  import progressSizesRaw from "../../demos/progress/sizes.svelte?raw"
  import ProgressTones from "../../demos/progress/tones.svelte"
  import progressTonesRaw from "../../demos/progress/tones.svelte?raw"
  import ProgressBounds from "../../demos/progress/bounds.svelte"
  import progressBoundsRaw from "../../demos/progress/bounds.svelte?raw"
  import ProgressFormatAndLocale from "../../demos/progress/format-and-locale.svelte"
  import progressFormatAndLocaleRaw from "../../demos/progress/format-and-locale.svelte?raw"
  import ProgressRicherAnnouncement from "../../demos/progress/richer-announcement.svelte"
  import progressRicherAnnouncementRaw from "../../demos/progress/richer-announcement.svelte?raw"
  import {
    sizeRows,
    toneRows,
    rootRows,
    trackRows,
    indicatorRows,
    labelRows,
    valueRows,
    stateRows,
  } from "../data/progress"

  const installCode = `import {
  Progress,
  ProgressLabel,
  ProgressValue,
  ProgressTrack,
  ProgressIndicator,
} from "@fractaldesign/negentropy-ui/progress"`

  const usageCode = `<script lang="ts">
  import {
    Progress,
    ProgressLabel,
    ProgressValue,
    ProgressTrack,
    ProgressIndicator,
  } from "@fractaldesign/negentropy-ui/progress"
<\/script>

<Progress value={60}>
  <ProgressLabel>Exporting video</ProgressLabel>
  <ProgressValue />
  <ProgressTrack>
    <ProgressIndicator />
  </ProgressTrack>
</Progress>`
</script>

<DemoShow
  title="Basic"
  description="A label, a formatted value and a track filled to 60%."
  source={progressBasicRaw}
  component={ProgressBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/progress`.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

The root holds the value and the range. `ProgressLabel` names the bar,
`ProgressValue` prints the formatted reading, and `ProgressIndicator` fills
`ProgressTrack`. Leave out `value` for an indeterminate task.

<CodeBlock code={usageCode} />

Progress only displays your state: it has no `onValueChange` and `value` is
not bindable. Pass the latest number as your task advances. For a reading such
as storage used rather than a task that finishes, use Meter.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Advancing a task"
  description="Pass a new value as the work completes. The bar reaches data-complete at 100%."
  source={progressAdvancingATaskRaw}
  component={ProgressAdvancingATask}
/>

<DemoShow
  title="Indeterminate"
  description="value={null} pulses a short fill; with reduced motion it becomes a still, full-width bar."
  source={progressIndeterminateRaw}
  component={ProgressIndeterminate}
/>

<DemoShow
  title="Sizes"
  description="size on the track sets the rail height: sm, md (default) and lg."
  source={progressSizesRaw}
  component={ProgressSizes}
/>

<DemoShow
  title="Tones"
  description="tone on the track recolours the indicator through its data-tone attribute."
  source={progressTonesRaw}
  component={ProgressTones}
/>

<DemoShow
  title="Bounds"
  description="min and max default to 0 and 100. Step 3 between 1 and 5 fills half the track."
  source={progressBoundsRaw}
  component={ProgressBounds}
/>

<DemoShow
  title="Format and locale"
  description="Intl.NumberFormat options, a function of the value, or a locale for digits and separators."
  source={progressFormatAndLocaleRaw}
  component={ProgressFormatAndLocale}
/>

<DemoShow
  title="Richer announcement"
  description="getValueLabel tells screen readers more than the compact visible reading."
  source={progressRicherAnnouncementRaw}
  component={ProgressRicherAnnouncement}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="ProgressTrack size" rows={sizeRows} />

<PropsTable caption="ProgressTrack tone" rows={toneRows} />

`tone` is published on the track as `data-tone`, and `fractalstyler.css` colours
the indicator from it:
`[data-slot="progress-track"][data-tone="success"] [data-slot="progress-indicator"]`.

State attributes for styling, present on every part: `data-indeterminate`
while the value is null, `data-progressing` while it is below `max`, and
`data-complete` once it reaches the end. The root also exposes
`--progress-value`, the value's position between the bounds as a percentage,
unset while indeterminate.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Progress (root)" rows={rootRows} />

<PropsTable caption="ProgressTrack" rows={trackRows} />

<PropsTable caption="ProgressIndicator" rows={indicatorRows} />

<PropsTable caption="ProgressLabel" rows={labelRows} />

<PropsTable caption="ProgressValue" rows={valueRows} />

<PropsTable caption="State" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- The root is a `role="progressbar"` exposing `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext`.
- Name it with `ProgressLabel`, or with `aria-label` on the root when the name should not be visible. An unnamed bar is announced only as "progress bar".
- An indeterminate bar has no `aria-valuenow`, so it is announced as busy rather than as a percentage.
- The visible `ProgressValue` is hidden from screen readers to avoid reading the value twice. Use `getValueLabel` when the number needs context, such as "3 of 12 files".
- Values outside the range are clamped for the fill, the percentage and `aria-valuenow`, so a value above the maximum reads as the maximum.
- The indeterminate fill animates; under `prefers-reduced-motion` the animation is dropped and the bar becomes a still, full-width, dimmed fill.
- Set `dir="rtl"` on surrounding content to fill the track from the right.
- Progress is not interactive and takes no focus. Keep the control that advances the task — a button, a form, a file input — separately focusable and labelled.

</Section>
