<script lang="ts">
  import {
    Calendar,
    CalendarPrevious,
    CalendarHeading,
    CalendarNext,
    CalendarMonthSelect,
    CalendarYearSelect,
    CalendarGrid,
    CalendarWeekdays,
    CalendarWeekday,
    CalendarWeeks,
    CalendarDay,
  } from "@fractaldesign/negentropy-ui/calendar"
  import { ChevronLeft, ChevronRight } from "@lucide/svelte"
</script>

<Calendar defaultMonth="1990-06" min="1920-01-01" max="2026-10-16" today="2026-10-16">
  <div class="flex items-center justify-between gap-1">
    <CalendarPrevious><ChevronLeft aria-hidden="true" /></CalendarPrevious>
    <div class="flex min-w-0 flex-1 gap-1">
      <CalendarMonthSelect aria-label="Month" />
      <CalendarYearSelect aria-label="Year" />
    </div>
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
</Calendar>
