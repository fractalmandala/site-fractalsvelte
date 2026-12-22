<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import DateInputBasic from "../../demos/date-input/basic.svelte"
  import dateInputBasicRaw from "../../demos/date-input/basic.svelte?raw"
  import DateInputDateAndTime from "../../demos/date-input/date-and-time.svelte"
  import dateInputDateAndTimeRaw from "../../demos/date-input/date-and-time.svelte?raw"
  import DateInputLocale from "../../demos/date-input/locale.svelte"
  import dateInputLocaleRaw from "../../demos/date-input/locale.svelte?raw"
  import DateInputControlled from "../../demos/date-input/controlled.svelte"
  import dateInputControlledRaw from "../../demos/date-input/controlled.svelte?raw"
  import DateInputControllerDemo from "../../demos/date-input/controller.svelte"
  import dateInputControllerRaw from "../../demos/date-input/controller.svelte?raw"
  import DateInputMinMaxErrors from "../../demos/date-input/min-max-errors.svelte"
  import dateInputMinMaxErrorsRaw from "../../demos/date-input/min-max-errors.svelte?raw"
  import DateInputCustomSegments from "../../demos/date-input/custom-segments.svelte"
  import dateInputCustomSegmentsRaw from "../../demos/date-input/custom-segments.svelte?raw"
  import DateInputSizes from "../../demos/date-input/sizes.svelte"
  import dateInputSizesRaw from "../../demos/date-input/sizes.svelte?raw"
  import DateInputStates from "../../demos/date-input/states.svelte"
  import dateInputStatesRaw from "../../demos/date-input/states.svelte?raw"
  import { sizeRows, rootRows, segmentRows, controllerRows, segmentStateRows } from "../data/date-input"

  const installCode = `import { DateInput, DateInputSegment } from "@fractaldesign/negentropy-ui/date-input"`

  const usageCode = `<script lang="ts">
  import { DateInput } from "@fractaldesign/negentropy-ui/date-input"
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
<\/script>

<Field>
  <FieldLabel>Start date</FieldLabel>
  <DateInput defaultValue="2026-11-02" />
</Field>`
</script>

<DemoShow
  title="Basic"
  description="Click the month and type 11042026. ArrowUp and ArrowDown step a segment."
  source={dateInputBasicRaw}
  component={DateInputBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/date-input`. The
controller creator and the segment types are re-exported from the same barrel.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Put the input in a Field and give it a label: the label names the group, and
clicking it focuses the first segment. The value is an ISO date string like
`"2026-11-02"`, the same as a native date input's. It stays `null` until every
segment holds something, so your app only sees whole dates.

<CodeBlock code={usageCode} />

Type digits and each segment fills, then moves on. A month that cannot take
another digit, like 4, moves on at once; typing a separator such as `/` or `.`
moves on too. The day stays within its month: moving from January 31 to
February shows the 28th. Paste a whole date into any segment.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Date and time"
  description="granularity='minute' adds the time. The value becomes 2026-11-02T14:30."
  source={dateInputDateAndTimeRaw}
  component={DateInputDateAndTime}
/>

<DemoShow
  title="Locale"
  description="The same date in British English, German and Japanese. Each orders its parts its own way."
  source={dateInputLocaleRaw}
  component={DateInputLocale}
/>

<DemoShow
  title="Controlled"
  description="bind:value reports each whole date, and null once any part is erased."
  source={dateInputControlledRaw}
  component={DateInputControlled}
/>

<DemoShow
  title="Controller"
  description="createDateInputController() sets, clears and focuses a segment from elsewhere."
  source={dateInputControllerRaw}
  component={DateInputControllerDemo}
/>

<DemoShow
  title="Min, max and errors"
  description="A date outside the bounds sets data-invalid and blocks its form."
  source={dateInputMinMaxErrorsRaw}
  component={DateInputMinMaxErrors}
/>

<DemoShow
  title="Custom segments"
  description="The children snippet receives state.segments. Render a DateInputSegment for each, keyed by segment.key."
  source={dateInputCustomSegmentsRaw}
  component={DateInputCustomSegments}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="DateInput size" rows={sizeRows} />

<DemoShow
  title="Sizes"
  description="size scales the field box; the segments keep their character-based widths."
  source={dateInputSizesRaw}
  component={DateInputSizes}
/>

<DemoShow
  title="States"
  description="disabled skips focus and the form. readOnly takes focus but never changes. required blocks an empty submit."
  source={dateInputStatesRaw}
  component={DateInputStates}
/>

Root state attributes: `data-disabled`, `data-readonly`, `data-required`,
`data-invalid`, `data-empty`. Each segment sets `data-type` to its unit
(`year`, `month`, `day`, `hour`, `minute`, `second`, `dayPeriod`) or `literal`
for the text between segments, plus `data-empty` while it holds nothing.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="DateInput (root)" rows={rootRows} />

<PropsTable caption="DateInputSegment" rows={segmentRows} />

<PropsTable caption="DateInputController" rows={controllerRows} />

<PropsTable caption="DateInputSegmentState" rows={segmentStateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- The root is a `group`, named by its Field's label or by your `aria-label`. Each segment is a spinbutton named by its unit, like "month", with its value, range and text. An empty segment reads as "Empty".
- The text between segments is hidden from screen readers, which read each segment's name instead.
- Segments are real inputs, so phones show a number pad and typing works before the page's script runs.
- **0–9** fill the segment, then move to the next one. **ArrowUp/ArrowDown** step by one, wrapping around; an empty segment starts at today.
- **PageUp/PageDown** step by more: a year by 5, a month by 3, a day by 7, minutes by 15. **Home/End** go to the segment's first or last value.
- **ArrowLeft/ArrowRight** move to the segment before or after. **Tab/Shift+Tab** move through the segments, then out of the input.
- **Backspace** removes the last digit, then empties the segment, then moves back. **Delete** empties it. **A/P** choose AM or PM on a 12-hour clock.
- **Enter** submits the form with what was typed. A partly filled or required empty date blocks the submit.
- In a right-to-left page the segments keep the locale's order, and ArrowLeft and ArrowRight follow the order on screen.

</Section>
