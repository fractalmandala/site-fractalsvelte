<script lang="ts">
  import {
    SegmentedControl,
    SegmentedControlItem,
    SegmentedControlIndicator,
    createSegmentedControlController,
  } from "@fractaldesign/negentropy-ui/segmented-control"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const range = createSegmentedControlController()

  let value = $state<string | null>("week")
  let reason = $state("")
</script>

<div class="flex flex-col items-center gap-3">
  <Button size="sm" tone="outline" onclick={() => range.setValue("month")}>Show Month</Button>
  <SegmentedControl
    aria-label="Range"
    bind:value
    controller={range}
    onValueChange={(next, details) => (reason = details.reason)}
  >
    <SegmentedControlIndicator />
    <SegmentedControlItem value="day">Day</SegmentedControlItem>
    <SegmentedControlItem value="week">Week</SegmentedControlItem>
    <SegmentedControlItem value="month">Month</SegmentedControlItem>
  </SegmentedControl>
  <p class="font-mono text-xs text-muted">{value ?? "none"} · {reason || "no change yet"}</p>
</div>
