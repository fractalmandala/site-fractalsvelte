<script lang="ts">
  import {
    Calendar,
    CalendarPrevious,
    CalendarHeading,
    CalendarNext,
    CalendarGrid,
    CalendarWeekdays,
    CalendarWeekday,
    CalendarWeeks,
    CalendarDay,
  } from "@fractaldesign/negentropy-ui/calendar"
  import { ChevronLeft, ChevronRight } from "@lucide/svelte"

  let dates = $state<string[]>(["2026-10-07", "2026-10-16", "2026-10-26"])
</script>

<div class="flex flex-col items-center gap-3">
  <Calendar
    mode="multiple"
    today="2026-10-16"
    value={dates}
    onValueChange={(value) => (dates = value as string[])}
  >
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
  </Calendar>
  <p class="text-sm text-muted">{dates.length} dates selected</p>
</div>
