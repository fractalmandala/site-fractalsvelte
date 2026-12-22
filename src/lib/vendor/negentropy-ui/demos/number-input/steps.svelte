<script lang="ts">
  import {
    NumberInput,
    NumberInputGroup,
    NumberInputControl,
    NumberInputDecrement,
    NumberInputIncrement,
  } from "@fractaldesign/negentropy-ui/number-input"
  import { Minus, Plus } from "@lucide/svelte"
</script>

<div class="flex w-56 flex-col gap-1.5">
  <label for="step-hours" class="text-sm font-medium text-fg">Hours</label>
  <NumberInput defaultValue={1.5} min={0} max={24} step={0.25} largeStep={1} smallStep={0.05}>
    <NumberInputGroup>
      <NumberInputDecrement aria-label="Decrease hours">
        <Minus aria-hidden="true" />
      </NumberInputDecrement>
      <NumberInputControl id="step-hours" />
      <NumberInputIncrement aria-label="Increase hours">
        <Plus aria-hidden="true" />
      </NumberInputIncrement>
    </NumberInputGroup>
  </NumberInput>
  <p class="text-sm text-muted">Shift steps by 1, Alt/Option by 0.05.</p>
</div>
