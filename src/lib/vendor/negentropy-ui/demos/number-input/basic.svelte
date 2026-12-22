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
  <label for="basic-quantity" class="text-sm font-medium text-fg">Quantity</label>
  <NumberInput defaultValue={1} min={0}>
    <NumberInputGroup>
      <NumberInputDecrement aria-label="Decrease quantity">
        <Minus aria-hidden="true" />
      </NumberInputDecrement>
      <NumberInputControl id="basic-quantity" />
      <NumberInputIncrement aria-label="Increase quantity">
        <Plus aria-hidden="true" />
      </NumberInputIncrement>
    </NumberInputGroup>
  </NumberInput>
</div>
