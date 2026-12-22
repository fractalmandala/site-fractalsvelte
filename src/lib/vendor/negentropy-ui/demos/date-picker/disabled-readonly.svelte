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

<div class="flex flex-wrap items-start gap-6">
  <DatePicker disabled defaultValue="2026-10-16" today="2026-10-16">
    <div>
      <DatePickerInput aria-label="Disabled date" />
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
  <DatePicker readOnly defaultValue="2026-10-16" today="2026-10-16">
    <div>
      <DatePickerInput aria-label="Read-only date" />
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
</div>
