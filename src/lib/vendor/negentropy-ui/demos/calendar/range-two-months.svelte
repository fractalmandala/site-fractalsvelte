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
  mode="range"
  months={2}
  pageBy="page"
  monthFormat="short"
  today="2026-10-16"
  defaultValue={["2026-10-12", "2026-10-16"]}
>
  <div class="flex items-center justify-between gap-1">
    <CalendarPrevious><ChevronLeft aria-hidden="true" /></CalendarPrevious>
    <CalendarHeading />
    <CalendarNext><ChevronRight aria-hidden="true" /></CalendarNext>
  </div>
  <div class="flex flex-wrap items-start justify-center gap-6">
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
</Calendar>
