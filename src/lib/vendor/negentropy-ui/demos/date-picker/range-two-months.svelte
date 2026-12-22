<script lang="ts">
  import {
    DatePicker,
    DatePickerInput,
    DatePickerTrigger,
    DatePickerContent,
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

  let row: HTMLElement | undefined = $state()
</script>

<DatePicker
  mode="range"
  months={2}
  pageBy="page"
  monthFormat="short"
  today="2026-10-16"
  defaultValue={["2026-10-12", "2026-10-16"]}
>
  <div bind:this={row}>
    <DatePickerInput aria-label="Check in" />
    <span class="shrink-0 text-muted">–</span>
    <DatePickerInput end aria-label="Check out" />
    <DatePickerTrigger><Calendar aria-hidden="true" /></DatePickerTrigger>
  </div>
  <DatePickerContent anchor={row} align="center">
    <div>
      <CalendarPrevious><ChevronLeft aria-hidden="true" /></CalendarPrevious>
      <CalendarHeading />
      <CalendarNext><ChevronRight aria-hidden="true" /></CalendarNext>
    </div>
    <div class="flex flex-wrap items-start justify-center gap-4">
      {#each [0, 1] as offset (offset)}
        <CalendarGrid {offset}>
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
      {/each}
    </div>
  </DatePickerContent>
</DatePicker>
