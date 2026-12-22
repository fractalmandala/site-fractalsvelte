<script lang="ts">
  import {
    DatePicker,
    DatePickerInput,
    DatePickerTrigger,
    DatePickerContent,
    DatePickerPreset,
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

<DatePicker mode="range" today="2026-10-16">
  <div>
    <DatePickerInput aria-label="Check in" />
    <span class="shrink-0 text-muted">–</span>
    <DatePickerInput end aria-label="Check out" />
    <DatePickerTrigger><Calendar aria-hidden="true" /></DatePickerTrigger>
  </div>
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
    <div>
      <DatePickerPreset value={["2026-10-10", "2026-10-16"]}>Last 7 days</DatePickerPreset>
      <DatePickerPreset value={["2026-09-17", "2026-10-16"]}>Last 30 days</DatePickerPreset>
      <DatePickerPreset value={["2026-10-01", "2026-10-31"]}>This month</DatePickerPreset>
    </div>
  </DatePickerContent>
</DatePicker>
