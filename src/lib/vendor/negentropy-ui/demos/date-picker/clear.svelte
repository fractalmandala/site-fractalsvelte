<script lang="ts">
  import {
    DatePicker,
    DatePickerInput,
    DatePickerTrigger,
    DatePickerContent,
    DatePickerHint,
    DatePickerClear,
  } from "@fractaldesign/negentropy-ui/date-picker"
  import {
    CalendarPrevious,
    CalendarHeading,
    CalendarNext,
    CalendarGrid,
    CalendarWeekdays,
    CalendarWeekday,
    CalendarWeeks,
    CalendarDay,
  } from "@fractaldesign/negentropy-ui/calendar"
  import { Calendar, ChevronLeft, ChevronRight, X } from "@lucide/svelte"
</script>

<DatePicker defaultValue="2026-10-16" today="2026-10-16">
  <div>
    <DatePickerInput aria-label="Due date" />
    <DatePickerClear aria-label="Clear date"><X aria-hidden="true" /></DatePickerClear>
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
</DatePicker>
