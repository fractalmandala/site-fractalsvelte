<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import CalendarBasic from "../../demos/calendar/basic.svelte"
  import calendarBasicRaw from "../../demos/calendar/basic.svelte?raw"
  import CalendarRangeTwoMonths from "../../demos/calendar/range-two-months.svelte"
  import calendarRangeTwoMonthsRaw from "../../demos/calendar/range-two-months.svelte?raw"
  import CalendarMultiple from "../../demos/calendar/multiple.svelte"
  import calendarMultipleRaw from "../../demos/calendar/multiple.svelte?raw"
  import CalendarControlled from "../../demos/calendar/controlled.svelte"
  import calendarControlledRaw from "../../demos/calendar/controlled.svelte?raw"
  import CalendarMonthYearSelects from "../../demos/calendar/month-year-selects.svelte"
  import calendarMonthYearSelectsRaw from "../../demos/calendar/month-year-selects.svelte?raw"
  import CalendarControllerDemo from "../../demos/calendar/controller.svelte"
  import calendarControllerRaw from "../../demos/calendar/controller.svelte?raw"
  import CalendarMinMaxUnavailable from "../../demos/calendar/min-max-unavailable.svelte"
  import calendarMinMaxUnavailableRaw from "../../demos/calendar/min-max-unavailable.svelte?raw"
  import CalendarDisabledReadonly from "../../demos/calendar/disabled-readonly.svelte"
  import calendarDisabledReadonlyRaw from "../../demos/calendar/disabled-readonly.svelte?raw"
  import CalendarFixedWeeks from "../../demos/calendar/fixed-weeks.svelte"
  import calendarFixedWeeksRaw from "../../demos/calendar/fixed-weeks.svelte?raw"
  import {
    navToneRows,
    modeRows,
    rootRows,
    prevNextRows,
    headingRows,
    selectsRows,
    gridRows,
    weekdaysWeeksRows,
    weekdayRows,
    dayRows,
  } from "../data/calendar"

  const installCode = `import {
  Calendar, CalendarPrevious, CalendarHeading, CalendarNext,
  CalendarGrid, CalendarWeekdays, CalendarWeekday, CalendarWeeks, CalendarDay,
} from "@fractaldesign/negentropy-ui/calendar"`

  const usageCode = `<script lang="ts">
  import {
    Calendar, CalendarPrevious, CalendarHeading, CalendarNext,
    CalendarGrid, CalendarWeekdays, CalendarWeekday, CalendarWeeks, CalendarDay,
  } from "@fractaldesign/negentropy-ui/calendar"
  import { ChevronLeft, ChevronRight } from "@lucide/svelte"
<\/script>

<Calendar defaultValue="2026-10-16" today="2026-10-16">
  <div class="flex items-center justify-between gap-1">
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
</Calendar>`
</script>

<DemoShow
  title="Basic"
  description="Choose a date, then use Previous or Next to change the month. Arrow keys move through the days."
  source={calendarBasicRaw}
  component={CalendarBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/calendar`. The
controller creator and the value types are re-exported from the same barrel.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Values are ISO date strings like `"2026-10-16"`, with no time or time zone
attached. The weekday and week helpers render the table structure; you render
each header and day from their snippets. An empty `Calendar` renders the whole
default structure, and an empty `CalendarGrid` renders its headers and weeks.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Range, two months"
  description="mode='range' previews the range as you move. Escape cancels an unfinished range."
  source={calendarRangeTwoMonthsRaw}
  component={CalendarRangeTwoMonths}
/>

<DemoShow
  title="Multiple"
  description="mode='multiple' toggles each date. Its value is always a sorted array."
  source={calendarMultipleRaw}
  component={CalendarMultiple}
/>

<DemoShow
  title="Controlled"
  description="bind:value and bind:month control the selection and the displayed month separately."
  source={calendarControlledRaw}
  component={CalendarControlled}
/>

<DemoShow
  title="Month and year selects"
  description="Native selects jump straight to a month, for a birthday. Years run from min to max."
  source={calendarMonthYearSelectsRaw}
  component={CalendarMonthYearSelects}
/>

<DemoShow
  title="Controller"
  description="createCalendarController() sets the value and moves focus from anywhere, turning the months to show the date."
  source={calendarControllerRaw}
  component={CalendarControllerDemo}
/>

<DemoShow
  title="Min, max and unavailable"
  description="Bounds stop the keys and the month buttons. Unavailable days stay focusable so they can be heard."
  source={calendarMinMaxUnavailableRaw}
  component={CalendarMinMaxUnavailable}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="CalendarPrevious / CalendarNext tone" rows={navToneRows} />

<PropsTable caption="Calendar mode" rows={modeRows} />

<DemoShow
  title="Disabled and read-only"
  description="disabled removes every control. readOnly keeps navigation but never changes the value."
  source={calendarDisabledReadonlyRaw}
  component={CalendarDisabledReadonly}
/>

<DemoShow
  title="Fixed weeks"
  description="fixedWeeks keeps six rows in every month so the height never changes; showOutsideDays={false} blanks the edges."
  source={calendarFixedWeeksRaw}
  component={CalendarFixedWeeks}
/>

Day state attributes for styling: `data-selected`, `data-today`,
`data-outside`, `data-unavailable`, `data-disabled`, `data-range-start`,
`data-range-middle`, `data-range-end`, `data-preview`. The root also sets
`data-mode` and `data-readonly`.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Calendar (root)" rows={rootRows} />

<PropsTable caption="CalendarPrevious / CalendarNext" rows={prevNextRows} />

<PropsTable caption="CalendarHeading" rows={headingRows} />

<PropsTable caption="CalendarMonthSelect / CalendarYearSelect" rows={selectsRows} />

<PropsTable caption="CalendarGrid" rows={gridRows} />

<PropsTable caption="CalendarWeekdays / CalendarWeeks" rows={weekdaysWeeksRows} />

<PropsTable caption="CalendarWeekday" rows={weekdayRows} />

<PropsTable caption="CalendarDay" rows={dayRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the grid of the WAI-ARIA date picker dialog: each month is a `grid` named by its month, weekday headers are `columnheader`s named by their full names, and each day is a focusable `gridcell` named by its full date, like "Friday, October 16, 2026".
- Days carry `aria-selected`, `aria-disabled` and `aria-current="date"` on today. A grid that selects several dates or a range is `aria-multiselectable`.
- The grid has one Tab stop: the selected date when visible, otherwise today, otherwise the first available date. Moving into another month shows it and then focuses the date.
- **Left/Right Arrow** move one day, following the page's direction; **Up/Down Arrow** move one week; **Home/End** go to the first or last day of the week.
- **Page Up/Page Down** move one month, keeping the day where possible; with **Shift** they move one year.
- **Enter/Space** select the focused date. **Escape** cancels an unfinished range.
- Unavailable dates cannot be selected but stay focusable, so keyboard and screen reader users can discover them. Dates outside `min` and `max` cannot receive focus.
- The heading is an `h2` the grid is labelled by, and screen readers hear it change. Keep one in the calendar even when you render your own selects, visually hidden if you like.

</Section>
