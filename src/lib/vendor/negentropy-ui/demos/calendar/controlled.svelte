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
    type CalendarValue,
  } from "@fractaldesign/negentropy-ui/calendar"
  import { ChevronLeft, ChevronRight } from "@lucide/svelte"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let value = $state<CalendarValue>("2026-10-16")
  let month = $state("2026-10")
</script>

<div class="flex flex-col items-center gap-3">
  <div class="flex gap-2">
    <Button size="sm" tone="outline" onclick={() => (value = "2026-10-20")}>Pick the 20th</Button>
    <Button size="sm" tone="outline" onclick={() => (month = "2026-12")}>Show December</Button>
  </div>
  <Calendar bind:value={value} bind:month={month} today="2026-10-16">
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
  <p class="text-sm text-muted">value: {String(value)} · month: {month}</p>
</div>
