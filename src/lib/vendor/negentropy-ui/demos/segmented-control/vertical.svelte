<script lang="ts">
  import {
    SegmentedControl,
    SegmentedControlItem,
    SegmentedControlIndicator,
  } from "@fractaldesign/negentropy-ui/segmented-control"
</script>

<SegmentedControl aria-label="Vertical alignment" orientation="vertical" defaultValue="middle">
  <SegmentedControlIndicator />
  <SegmentedControlItem value="top">Top</SegmentedControlItem>
  <SegmentedControlItem value="middle">Middle</SegmentedControlItem>
  <SegmentedControlItem value="bottom">Bottom</SegmentedControlItem>
</SegmentedControl>
