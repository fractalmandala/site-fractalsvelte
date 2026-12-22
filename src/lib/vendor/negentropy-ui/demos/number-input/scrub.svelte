<script lang="ts">
  import {
    NumberInput,
    NumberInputGroup,
    NumberInputControl,
    NumberInputScrubArea,
    NumberInputScrubAreaCursor,
  } from "@fractaldesign/negentropy-ui/number-input"
  import { MoveHorizontal } from "@lucide/svelte"

  let scrubbed = $state<number | null>(120)
</script>

<div class="flex w-56 flex-col gap-1.5">
  <NumberInput defaultValue={120} min={0} onValueCommit={(value) => (scrubbed = value)}>
    <NumberInputScrubArea pixelsPerStep={4}>
      <label for="scrub-x" class="text-sm font-medium text-fg">X position</label>
      <NumberInputScrubAreaCursor>
        <MoveHorizontal aria-hidden="true" />
      </NumberInputScrubAreaCursor>
    </NumberInputScrubArea>
    <NumberInputGroup>
      <NumberInputControl id="scrub-x" />
    </NumberInputGroup>
  </NumberInput>
  <p class="text-sm text-muted">Drag the label sideways. Committed: {scrubbed ?? "empty"}</p>
</div>
