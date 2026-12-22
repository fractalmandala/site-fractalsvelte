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

<DatePicker
  defaultValue="2026-10-16"
  today="2026-10-16"
  min="2026-10-05"
  max="2026-11-20"
  unavailable={[{ weekday: [0, 6] }]}
>
  <div>
    <DatePickerInput aria-label="Delivery date" />
    <DatePickerTrigger><Calendar aria-hidden="true" /></DatePickerTrigger>
  </div>
  <DatePickerHint>
    {#snippet children(state)}
      Like {state.example}
    {/snippet}
  </DatePickerHint>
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
