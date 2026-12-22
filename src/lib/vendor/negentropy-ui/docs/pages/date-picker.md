<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import DatePickerBasic from "../../demos/date-picker/basic.svelte"
  import datePickerBasicRaw from "../../demos/date-picker/basic.svelte?raw"
  import DatePickerRangeTwoMonths from "../../demos/date-picker/range-two-months.svelte"
  import datePickerRangeTwoMonthsRaw from "../../demos/date-picker/range-two-months.svelte?raw"
  import DatePickerPresets from "../../demos/date-picker/presets.svelte"
  import datePickerPresetsRaw from "../../demos/date-picker/presets.svelte?raw"
  import DatePickerClearDemo from "../../demos/date-picker/clear.svelte"
  import datePickerClearRaw from "../../demos/date-picker/clear.svelte?raw"
  import DatePickerControlled from "../../demos/date-picker/controlled.svelte"
  import datePickerControlledRaw from "../../demos/date-picker/controlled.svelte?raw"
  import DatePickerControllerDemo from "../../demos/date-picker/controller.svelte"
  import datePickerControllerRaw from "../../demos/date-picker/controller.svelte?raw"
  import DatePickerMinMaxUnavailable from "../../demos/date-picker/min-max-unavailable.svelte"
  import datePickerMinMaxUnavailableRaw from "../../demos/date-picker/min-max-unavailable.svelte?raw"
  import DatePickerLanguage from "../../demos/date-picker/language.svelte"
  import datePickerLanguageRaw from "../../demos/date-picker/language.svelte?raw"
  import DatePickerDisabledReadonly from "../../demos/date-picker/disabled-readonly.svelte"
  import datePickerDisabledReadonlyRaw from "../../demos/date-picker/disabled-readonly.svelte?raw"
  import DatePickerStayingOpen from "../../demos/date-picker/staying-open.svelte"
  import datePickerStayingOpenRaw from "../../demos/date-picker/staying-open.svelte?raw"
  import DatePickerInAForm from "../../demos/date-picker/in-a-form.svelte"
  import datePickerInAFormRaw from "../../demos/date-picker/in-a-form.svelte?raw"
  import {
    modeRows,
    presentationRows,
    closingRows,
    rootRows,
    inputRows,
    triggerRows,
    hintRows,
    clearRows,
    contentRows,
    presetRows,
    calendarPartsRows,
    controllerRows,
  } from "../data/date-picker"

  const installCode = `import {
  DatePicker, DatePickerInput, DatePickerTrigger, DatePickerContent,
  DatePickerHint, DatePickerClear, DatePickerPreset,
} from "@fractaldesign/negentropy-ui/date-picker"
import {
  CalendarPrevious, CalendarHeading, CalendarNext,
  CalendarGrid, CalendarWeekdays, CalendarWeekday, CalendarWeeks, CalendarDay,
} from "@fractaldesign/negentropy-ui/calendar"`

  const usageCode = `<script lang="ts">
  import {
    DatePicker, DatePickerInput, DatePickerTrigger, DatePickerContent, DatePickerHint,
  } from "@fractaldesign/negentropy-ui/date-picker"
  import {
    CalendarPrevious, CalendarHeading, CalendarNext,
    CalendarGrid, CalendarWeekdays, CalendarWeekday, CalendarWeeks, CalendarDay,
  } from "@fractaldesign/negentropy-ui/calendar"
  import { Calendar, ChevronLeft, ChevronRight } from "@lucide/svelte"
<\/script>

<DatePicker defaultValue="2026-10-16" today="2026-10-16">
  <div>
    <DatePickerInput aria-label="Due date" />
    <DatePickerTrigger><Calendar aria-hidden="true" /></DatePickerTrigger>
  </div>
  <DatePickerHint />
  <DatePickerContent>
    <div>
      <CalendarPrevious><ChevronLeft aria-hidden="true" /></CalendarPrevious>
      <CalendarHeading />
      <CalendarNext><ChevronRight aria-hidden="true" /></CalendarNext>
    </div>
    <CalendarGrid>
      <CalendarWeekdays>
        {#snippet children(index)}
          <CalendarWeekday {index} />
        {/snippet}
      </CalendarWeekdays>
      <CalendarWeeks>
        {#snippet children(cell)}
          <CalendarDay value={cell.date} />
        {/snippet}
      </CalendarWeeks>
    </CalendarGrid>
  </DatePickerContent>
</DatePicker>`
</script>

<DemoShow
  title="Basic"
  description="Type a date and press Enter, or open the calendar and choose a day. The field formats the date once it is committed."
  source={datePickerBasicRaw}
  component={DatePickerBasic}
/>

<Section id="installation" title="Installation">

Import the picker parts from Negentropy UI. They wrap
`@ui-sdk/svelte/date-picker`. The calendar parts inside the popup come from
`@fractaldesign/negentropy-ui/calendar` and are also re-exported from the
date-picker barrel, so one import is enough. `createDatePickerController` and
the value types come from the same barrel.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Put the input and the trigger in a plain `div`: the root styles that row as the
field, and widens it when a second input is beside the first. `DatePickerHint`
writes the format to type, like MM/DD/YYYY. Inside `DatePickerContent`, the
first `div` becomes the header row and a `div` holding presets becomes the
footer row. Values are ISO date strings such as `"2026-10-16"`, or
`[start, end]` in range mode.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Range, two months"
  description="mode='range' gives each end its own input. The popup stays open after the start and closes once the end is chosen. anchor centers it under the whole row."
  source={datePickerRangeTwoMonthsRaw}
  component={DatePickerRangeTwoMonths}
/>

<DemoShow
  title="Presets"
  description="A preset selects its value and closes the popup. It shows aria-pressed and data-selected while it matches the selection. Your application works out the relative dates."
  source={datePickerPresetsRaw}
  component={DatePickerPresets}
/>

<DemoShow
  title="Clear"
  description="DatePickerClear empties the value and focuses the input. It hides itself with data-empty while there is nothing to clear."
  source={datePickerClearRaw}
  component={DatePickerClearDemo}
/>

<DemoShow
  title="Controlled"
  description="The value, the displayed month and the open state are separate. bind:value, bind:month and bind:open each control one of them."
  source={datePickerControlledRaw}
  component={DatePickerControlled}
/>

<DemoShow
  title="Controller"
  description="createDatePickerController() sets the value, turns the months, opens and closes the popup, and focuses a date from anywhere."
  source={datePickerControllerRaw}
  component={DatePickerControllerDemo}
/>

<DemoShow
  title="Min, max and unavailable"
  description="The bounds apply to typing, the calendar, presets and the controller alike. Type 11/21/2026, then 10/17/2026: both are refused. 10/19/2026 is accepted."
  source={datePickerMinMaxUnavailableRaw}
  component={DatePickerMinMaxUnavailable}
/>

<DemoShow
  title="Language"
  description="locale sets the input's format, the hint, the month names and the date labels. Type 3.12.2026 and press Enter. Values stay Gregorian ISO dates."
  source={datePickerLanguageRaw}
  component={DatePickerLanguage}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="DatePicker mode" rows={modeRows} />

<PropsTable caption="presentation" rows={presentationRows} />

<PropsTable caption="Closing behaviour" rows={closingRows} />

<DemoShow
  title="Disabled and read-only"
  description="disabled stops typing, opening and selection. readOnly lets people open the calendar and read its dates without changing the value."
  source={datePickerDisabledReadonlyRaw}
  component={DatePickerDisabledReadonly}
/>

<DemoShow
  title="Staying open"
  description="closeOnSelect={false} keeps the calendar open after a date, a finished range or a preset, for comparing several choices."
  source={datePickerStayingOpenRaw}
  component={DatePickerStayingOpen}
/>

<DemoShow
  title="In a form"
  description="name submits an ISO date. In a Field, the label, description and errors connect to the input, and required blocks an empty submission. A form reset restores defaultValue."
  source={datePickerInAFormRaw}
  component={DatePickerInAForm}
/>

State attributes for styling: the root sets `data-mode`, `data-open`,
`data-closed`, `data-readonly`, `data-disabled` and `data-invalid`; the input
sets `data-invalid` and `data-disabled`; the trigger sets `data-open`; the
content sets `data-presentation`, `data-starting-style` and
`data-ending-style`; Clear sets `data-empty` and a preset sets
`data-selected`. Days carry the [Calendar](/negentropy-ui/calendar) attributes.
Every part also has a `data-slot`, such as `date-picker-input`.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="DatePicker (root)" rows={rootRows} />

<PropsTable caption="DatePickerInput" rows={inputRows} />

<PropsTable caption="DatePickerTrigger" rows={triggerRows} />

<PropsTable caption="DatePickerHint" rows={hintRows} />

<PropsTable caption="DatePickerClear" rows={clearRows} />

<PropsTable caption="DatePickerContent" rows={contentRows} />

<PropsTable caption="DatePickerPreset" rows={presetRows} />

<PropsTable caption="Calendar parts inside the popup" rows={calendarPartsRows} />

<PropsTable caption="DatePickerController" rows={controllerRows} />

Change reasons on `onValueChange`: `item-press`, `input-commit`,
`preset-press`, `clear-press`, `reset`, `restore`, `imperative`. On
`onOpenChange` they also include `trigger-press`, `outside-press`,
`escape-key`, `focus-out`, `window-blur`, `close-press`, `back` and `swipe`.

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA date picker dialog: a plain text input every screen reader handles, a trigger button with `aria-haspopup="dialog"` and `aria-expanded` named by the chosen date, and a dialog holding the calendar's grid.
- The input parses what is typed on **Enter** or on leaving the field, using the locale's order. It also accepts ISO dates, digits without separators, two-digit years and month names. A date without a year uses the current year.
- Text that is not a date stays as typed and sets `aria-invalid` and `data-invalid`, keeping the previous value. The input reports "Enter a valid date." as its validation message, so its form will not submit until the text is a date again or empty.
- `DatePickerHint` is a span that describes the input, so the format to type is heard rather than guessed.
- **Alt+Down Arrow** in the input opens the calendar. **Enter/Space** on the trigger opens or closes it.
- Opening focuses the selected date, otherwise today, otherwise the first focusable date. The calendar's arrow keys, Home/End and Page Up/Page Down work inside the popup, and an ancestor's `dir="rtl"` reverses Left and Right Arrow.
- **Escape** cancels an unfinished range first, then closes the popup. **Tab** moves through the controls and closes it on leaving, when dismissal is allowed. Picking a day fills the input, closes the dialog and returns focus to the trigger.
- In range mode each end can be typed, an end before the start is invalid, and the value changes only once both ends are set. Clearing either input clears the whole value while leaving the other date visible.
- Presets expose `aria-pressed`, and a preset holding a date that cannot be picked is disabled. Clear empties the value and focuses the input.
- `required` blocks an empty submission, a form reset restores `defaultValue`, and a disabled `fieldset` or Field disables the picker. Hidden inputs submit the initial value on the server before hydration too.
- The trigger, popup and calendar navigation have English accessible labels by default. Pass `aria-label` to translate them alongside `locale`.

</Section>
