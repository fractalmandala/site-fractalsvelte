<script lang="ts">
  import {
    DatePicker,
    DatePickerInput,
    DatePickerTrigger,
    DatePickerContent,
    DatePickerHint,
    type DatePickerValue,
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

  let value = $state<DatePickerValue>("2026-10-16")
  let open = $state(false)
</script>

<div class="flex flex-col items-start gap-3">
  <div class="flex gap-2">
    <Button size="sm" tone="outline" onclick={() => (value = "2026-12-25")}>Christmas</Button>
    <Button size="sm" tone="outline" onclick={() => (open = !open)}>Toggle calendar</Button>
  </div>
  <DatePicker bind:value={value} bind:open={open} today="2026-10-16">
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
  <p class="text-sm text-muted">value: {value ?? "null"} · open: {open}</p>
</div>
