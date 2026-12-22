<script lang="ts">
  import {
    SegmentedControl,
    SegmentedControlItem,
    SegmentedControlIndicator,
  } from "@fractaldesign/negentropy-ui/segmented-control"
</script>

<div class="flex flex-col items-center gap-3">
  <SegmentedControl aria-label="Theme" defaultValue="system" disabled>
    <SegmentedControlIndicator />
    <SegmentedControlItem value="light">Light</SegmentedControlItem>
    <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
    <SegmentedControlItem value="system">System</SegmentedControlItem>
  </SegmentedControl>
  <SegmentedControl aria-label="Billing period" defaultValue="monthly">
    <SegmentedControlIndicator />
    <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
    <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
    <SegmentedControlItem value="lifetime" disabled>Lifetime</SegmentedControlItem>
  </SegmentedControl>
</div>
