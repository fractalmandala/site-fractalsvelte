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

<div class="flex w-56 flex-col gap-4">
  <div class="flex flex-col gap-1.5">
    <label for="state-disabled" class="text-sm font-medium text-fg">Sold out</label>
    <NumberInput defaultValue={3} disabled>
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Decrease">
          <Minus aria-hidden="true" />
        </NumberInputDecrement>
        <NumberInputControl id="state-disabled" />
        <NumberInputIncrement aria-label="Increase">
          <Plus aria-hidden="true" />
        </NumberInputIncrement>
      </NumberInputGroup>
    </NumberInput>
  </div>
  <div class="flex flex-col gap-1.5">
    <label for="state-readonly" class="text-sm font-medium text-fg">Seats included</label>
    <NumberInput defaultValue={5} readOnly>
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Decrease">
          <Minus aria-hidden="true" />
        </NumberInputDecrement>
        <NumberInputControl id="state-readonly" />
        <NumberInputIncrement aria-label="Increase">
          <Plus aria-hidden="true" />
        </NumberInputIncrement>
      </NumberInputGroup>
    </NumberInput>
  </div>
</div>
