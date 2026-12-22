<script lang="ts">
  import {
    NumberInput,
    NumberInputGroup,
    NumberInputControl,
    NumberInputDecrement,
    NumberInputIncrement,
    createNumberInputController,
  } from "@fractaldesign/negentropy-ui/number-input"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Minus, Plus } from "@lucide/svelte"

  const zoom = createNumberInputController()
</script>

<div class="flex w-56 flex-col gap-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => zoom.decrement({ large: true })}>Zoom out</Button>
    <Button size="sm" tone="outline" onclick={() => zoom.increment({ large: true })}>Zoom in</Button>
    <Button size="sm" tone="outline" onclick={() => zoom.setValue(100)}>Actual size</Button>
    <Button size="sm" tone="outline" onclick={() => zoom.focus()}>Focus</Button>
  </div>
  <div class="flex flex-col gap-1.5">
    <label for="controller-zoom" class="text-sm font-medium text-fg">Zoom</label>
    <NumberInput
      defaultValue={100}
      min={10}
      max={400}
      step={10}
      format={{ style: "unit", unit: "percent" }}
      controller={zoom}
    >
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Decrease zoom"><Minus aria-hidden="true" /></NumberInputDecrement>
        <NumberInputControl id="controller-zoom" />
        <NumberInputIncrement aria-label="Increase zoom"><Plus aria-hidden="true" /></NumberInputIncrement>
      </NumberInputGroup>
    </NumberInput>
  </div>
</div>
