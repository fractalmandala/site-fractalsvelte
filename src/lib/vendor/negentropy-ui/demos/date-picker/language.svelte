<script lang="ts">
  import {
    DatePicker,
    DatePickerInput,
    DatePickerTrigger,
    DatePickerContent,
    DatePickerHint,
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
  import { Calendar, ChevronLeft, ChevronRight } from "@lucide/svelte"
</script>

<DatePicker locale="de-DE" defaultValue="2026-10-16" today="2026-10-16">
  <div>
    <DatePickerInput aria-label="Fälligkeitsdatum" />
    <DatePickerTrigger aria-label="Kalender öffnen"><Calendar aria-hidden="true" /></DatePickerTrigger>
  </div>
  <DatePickerHint />
  <DatePickerContent>
    <div>
      <CalendarPrevious aria-label="Voriger Monat"><ChevronLeft aria-hidden="true" /></CalendarPrevious>
      <CalendarHeading />
      <CalendarNext aria-label="Nächster Monat"><ChevronRight aria-hidden="true" /></CalendarNext>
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
