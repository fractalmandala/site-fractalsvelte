<script lang="ts">
  import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@fractaldesign/negentropy-ui/checkbox"
  import { Check, Minus } from "@lucide/svelte"

  const toppings = [
    { value: "cheese", label: "Cheese" },
    { value: "mushrooms", label: "Mushrooms" },
    { value: "olives", label: "Olives" },
    { value: "peppers", label: "Peppers" },
  ]
</script>

<div class="w-full max-w-xs">
  <CheckboxGroup aria-label="Toppings" defaultValue={["cheese", "olives"]} allValues={toppings.map((t) => t.value)}>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-fg">
      <Checkbox parent>
        <CheckboxIndicator>
          {#snippet children(state)}
            {#if state.indeterminate}<Minus aria-hidden="true" />{:else}<Check aria-hidden="true" />{/if}
          {/snippet}
        </CheckboxIndicator>
      </Checkbox>
      Select all
    </label>
    <div class="flex flex-col gap-2.5 border-l border-line pl-4">
      {#each toppings as topping (topping.value)}
        <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
          <Checkbox value={topping.value}>
            <CheckboxIndicator>
              <Check aria-hidden="true" />
            </CheckboxIndicator>
          </Checkbox>
          {topping.label}
        </label>
      {/each}
    </div>
  </CheckboxGroup>
</div>
