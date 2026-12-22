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

<div class="flex w-56 flex-col gap-3">
  <NumberInput defaultValue={4} min={0}>
    <NumberInputGroup size="sm">
      <NumberInputDecrement aria-label="Decrease small"><Minus aria-hidden="true" /></NumberInputDecrement>
      <NumberInputControl aria-label="Small" />
      <NumberInputIncrement aria-label="Increase small"><Plus aria-hidden="true" /></NumberInputIncrement>
    </NumberInputGroup>
  </NumberInput>
  <NumberInput defaultValue={4} min={0}>
    <NumberInputGroup size="md">
      <NumberInputDecrement aria-label="Decrease medium"><Minus aria-hidden="true" /></NumberInputDecrement>
      <NumberInputControl aria-label="Medium" />
      <NumberInputIncrement aria-label="Increase medium"><Plus aria-hidden="true" /></NumberInputIncrement>
    </NumberInputGroup>
  </NumberInput>
  <NumberInput defaultValue={4} min={0}>
    <NumberInputGroup size="lg">
      <NumberInputDecrement aria-label="Decrease large"><Minus aria-hidden="true" /></NumberInputDecrement>
      <NumberInputControl aria-label="Large" />
      <NumberInputIncrement aria-label="Increase large"><Plus aria-hidden="true" /></NumberInputIncrement>
    </NumberInputGroup>
  </NumberInput>
</div>
