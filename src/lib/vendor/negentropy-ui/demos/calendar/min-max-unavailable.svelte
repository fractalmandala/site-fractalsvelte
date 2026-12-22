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
</script>

<Calendar
  defaultValue="2026-10-16"
  today="2026-10-16"
  min="2026-10-05"
  max="2026-11-20"
  unavailable={["2026-10-08", { from: "2026-10-20", to: "2026-10-23" }, { weekday: [0, 6] }]}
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
