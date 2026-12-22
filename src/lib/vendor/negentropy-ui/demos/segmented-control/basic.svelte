<script lang="ts">
  import { List, LayoutGrid, SquareKanban } from "@lucide/svelte"
  import {
    SegmentedControl,
    SegmentedControlItem,
    SegmentedControlIndicator,
  } from "@fractaldesign/negentropy-ui/segmented-control"
</script>

<SegmentedControl aria-label="View" defaultValue="list">
  <SegmentedControlIndicator />
  <SegmentedControlItem value="list"><List aria-hidden="true" /> List</SegmentedControlItem>
  <SegmentedControlItem value="grid"><LayoutGrid aria-hidden="true" /> Grid</SegmentedControlItem>
  <SegmentedControlItem value="board"><SquareKanban aria-hidden="true" /> Board</SegmentedControlItem>
</SegmentedControl>
