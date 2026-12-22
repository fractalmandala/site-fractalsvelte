<script lang="ts">
  import {
    DatePicker,
    DatePickerInput,
    DatePickerTrigger,
    DatePickerContent,
    DatePickerHint,
    createDatePickerController,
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
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const picker = createDatePickerController()
</script>

<div class="flex flex-col items-start gap-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => picker.setValue("2026-12-25")}>Choose Christmas</Button>
    <Button size="sm" tone="outline" onclick={() => picker.open()}>Open</Button>
    <Button size="sm" tone="outline" onclick={() => picker.close()}>Close</Button>
  </div>
  <DatePicker controller={picker} defaultValue="2026-10-16" today="2026-10-16">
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
  </DatePicker>
</div>
