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
  <label for="bounds-guests" class="text-sm font-medium text-fg">Guests</label>
  <NumberInput defaultValue={2} min={1} max={8}>
    <NumberInputGroup>
      <NumberInputDecrement aria-label="Decrease guests">
        <Minus aria-hidden="true" />
      </NumberInputDecrement>
      <NumberInputControl id="bounds-guests" />
      <NumberInputIncrement aria-label="Increase guests">
        <Plus aria-hidden="true" />
      </NumberInputIncrement>
    </NumberInputGroup>
  </NumberInput>
  <p class="text-sm text-muted">Tables seat between 1 and 8 guests.</p>
</div>
