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
    createCalendarController,
  } from "@fractaldesign/negentropy-ui/calendar"
  import { ChevronLeft, ChevronRight } from "@lucide/svelte"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const calendar = createCalendarController()

  function select(date: string) {
    calendar.setValue(date)
    calendar.focus(date)
  }
</script>

<div class="flex flex-col items-center gap-3">
  <div class="flex gap-2">
    <Button size="sm" tone="outline" onclick={() => select("2026-12-25")}>Go to Christmas</Button>
    <Button size="sm" tone="outline" onclick={() => select("2026-10-16")}>Back to today</Button>
  </div>
  <Calendar controller={calendar} defaultValue="2026-10-16" defaultMonth="2026-10" today="2026-10-16">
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
</div>
