<script lang="ts">
  import {
    NumberInput,
    NumberInputGroup,
    NumberInputControl,
    NumberInputDecrement,
    NumberInputIncrement,
  } from "@fractaldesign/negentropy-ui/number-input"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Minus, Plus, RotateCcw, Trash2 } from "@lucide/svelte"

  let servings = $state<number | null>(4)
  let committed = $state("")
</script>

<div class="flex w-56 flex-col gap-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => (servings = 4)}>
      <RotateCcw aria-hidden="true" /> Reset to 4
    </Button>
    <Button size="sm" tone="outline" onclick={() => (servings = null)}>
      <Trash2 aria-hidden="true" /> Clear
    </Button>
  </div>
  <div class="flex flex-col gap-1.5">
    <label for="controlled-servings" class="text-sm font-medium text-fg">Servings</label>
    <NumberInput
      bind:value={servings}
      min={1}
      max={12}
      onValueCommit={(value, details) =>
        (committed = (value ?? "empty") + " (" + details.reason + ")")}
    >
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Decrease servings">
          <Minus aria-hidden="true" />
        </NumberInputDecrement>
        <NumberInputControl id="controlled-servings" />
        <NumberInputIncrement aria-label="Increase servings">
          <Plus aria-hidden="true" />
        </NumberInputIncrement>
      </NumberInputGroup>
    </NumberInput>
  </div>
  <p class="text-sm text-muted">Value: {servings ?? "empty"}</p>
  <p class="text-sm text-muted">Committed: {committed || "not yet"}</p>
</div>
