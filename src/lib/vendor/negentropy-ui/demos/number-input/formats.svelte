<script lang="ts">
  import {
    NumberInput,
    NumberInputGroup,
    NumberInputControl,
    NumberInputDecrement,
    NumberInputIncrement,
  } from "@fractaldesign/negentropy-ui/number-input"
  import { Minus, Plus } from "@lucide/svelte"

  const formats = [
    { id: "fmt-price", label: "Price", defaultValue: 19.99, step: 0.01, format: { style: "currency", currency: "USD" } },
    { id: "fmt-discount", label: "Discount", defaultValue: 0.15, step: 0.01, format: { style: "percent" } },
    { id: "fmt-weight", label: "Weight", defaultValue: 2.5, step: 0.1, format: { style: "unit", unit: "kilogram" } },
  ] satisfies {
    id: string
    label: string
    defaultValue: number
    step: number
    format: Intl.NumberFormatOptions
  }[]
</script>

<div class="flex w-56 flex-col gap-4">
  {#each formats as f (f.id)}
    <div class="flex flex-col gap-1.5">
      <label for={f.id} class="text-sm font-medium text-fg">{f.label}</label>
      <NumberInput defaultValue={f.defaultValue} min={0} step={f.step} format={f.format}>
        <NumberInputGroup>
          <NumberInputDecrement aria-label={"Decrease " + f.label}>
            <Minus aria-hidden="true" />
          </NumberInputDecrement>
          <NumberInputControl id={f.id} />
          <NumberInputIncrement aria-label={"Increase " + f.label}>
            <Plus aria-hidden="true" />
          </NumberInputIncrement>
        </NumberInputGroup>
      </NumberInput>
    </div>
  {/each}
</div>
