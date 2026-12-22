<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import TimeInputBasic from "../../demos/time-input/basic.svelte"
  import timeInputBasicRaw from "../../demos/time-input/basic.svelte?raw"
  import TimeInputClockSeconds from "../../demos/time-input/clock-seconds.svelte"
  import timeInputClockSecondsRaw from "../../demos/time-input/clock-seconds.svelte?raw"
  import TimeInputControlled from "../../demos/time-input/controlled.svelte"
  import timeInputControlledRaw from "../../demos/time-input/controlled.svelte?raw"
  import TimeInputControllerDemo from "../../demos/time-input/controller.svelte"
  import timeInputControllerRaw from "../../demos/time-input/controller.svelte?raw"
  import TimeInputMinMax from "../../demos/time-input/min-max.svelte"
  import timeInputMinMaxRaw from "../../demos/time-input/min-max.svelte?raw"
  import TimeInputCustomSegments from "../../demos/time-input/custom-segments.svelte"
  import timeInputCustomSegmentsRaw from "../../demos/time-input/custom-segments.svelte?raw"
  import TimeInputSizes from "../../demos/time-input/sizes.svelte"
  import timeInputSizesRaw from "../../demos/time-input/sizes.svelte?raw"
  import TimeInputStates from "../../demos/time-input/states.svelte"
  import timeInputStatesRaw from "../../demos/time-input/states.svelte?raw"
  import { sizeRows, granularityRows, rootRows, segmentRows, controllerRows, segmentStateRows } from "../data/time-input"

  const installCode = `import { TimeInput, TimeInputSegment } from "@fractaldesign/negentropy-ui/time-input"`

  const usageCode = `<script lang="ts">
  import { TimeInput } from "@fractaldesign/negentropy-ui/time-input"
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
<\/script>

<Field>
  <FieldLabel>Meeting time</FieldLabel>
  <TimeInput defaultValue="09:30" />
</Field>`
</script>

<DemoShow
  title="Basic"
  description="Type the hour, then the minute. On a 12-hour clock, A and P switch the day period."
  source={timeInputBasicRaw}
  component={TimeInputBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/time-input`. The
controller creator and the segment types are re-exported from the same barrel.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Put the input in a Field and give it a label. The value is a 24-hour time like
`"14:30"`, the same as a native time input's, whatever clock the input shows.
It stays `null` until every segment holds something.

<CodeBlock code={usageCode} />

Click the hour and type `230`, then `P`. Each segment fills and moves on;
ArrowUp and ArrowDown step the focused one.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Clock and seconds"
  description="hourCycle chooses the clock; granularity='second' adds seconds. All three submit 24-hour values."
  source={timeInputClockSecondsRaw}
  component={TimeInputClockSeconds}
/>

<DemoShow
  title="Controlled"
  description="bind:value reports each whole time, and null once any segment is erased."
  source={timeInputControlledRaw}
  component={TimeInputControlled}
/>

<DemoShow
  title="Controller"
  description="createTimeInputController() sets, clears and focuses a segment from elsewhere."
  source={timeInputControllerRaw}
  component={TimeInputControllerDemo}
/>

<DemoShow
  title="Min and max"
  description="A time outside the bounds sets data-invalid and blocks its form."
  source={timeInputMinMaxRaw}
  component={TimeInputMinMax}
/>

<DemoShow
  title="Custom segments"
  description="The children snippet receives state.segments. Render a TimeInputSegment for each, keyed by segment.key."
  source={timeInputCustomSegmentsRaw}
  component={TimeInputCustomSegments}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="TimeInput size" rows={sizeRows} />

<PropsTable caption="TimeInput granularity and hourCycle" rows={granularityRows} />

<DemoShow
  title="Sizes"
  description="size scales the field box; the segments keep their character-based widths."
  source={timeInputSizesRaw}
  component={TimeInputSizes}
/>

<DemoShow
  title="States"
  description="disabled skips focus and the form. readOnly takes focus but never changes. required blocks an empty submit."
  source={timeInputStatesRaw}
  component={TimeInputStates}
/>

Root state attributes: `data-disabled`, `data-readonly`, `data-required`,
`data-invalid`, `data-empty`. Each segment sets `data-type` to `hour`,
`minute`, `second`, `dayPeriod` or `literal`, plus `data-empty` while it holds
nothing.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="TimeInput (root)" rows={rootRows} />

<PropsTable caption="TimeInputSegment" rows={segmentRows} />

<PropsTable caption="TimeInputController" rows={controllerRows} />

<PropsTable caption="TimeInputSegmentState" rows={segmentStateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- The root is a `group`, named by its Field's label or by your `aria-label`. Each segment is a spinbutton named by its unit, like "hour" or "AM/PM", with its value, range and text.
- The text between segments is hidden from screen readers, which read each segment's name instead. Segments are real inputs, so phones show a number pad.
- **0–9** fill the segment, then move to the next one. **ArrowUp/ArrowDown** step by one, wrapping around; an empty segment starts at the current time.
- **PageUp/PageDown** take bigger steps, minutes by 15. **Home/End** go to the segment's first or last value.
- **ArrowLeft/ArrowRight** move between segments. **Tab/Shift+Tab** move through them, then out of the input.
- **Backspace** removes the last digit, then empties the segment, then moves back. **Delete** empties it. **A/P** choose AM or PM on a 12-hour clock.
- **Enter** submits the form with what was typed. A partly filled or required empty time blocks the submit, and a time outside `min`/`max` is invalid.
- A 24-hour clock has no AM/PM segment. In a right-to-left page the segments keep the locale's order, and ArrowLeft and ArrowRight follow the order on screen.

</Section>
