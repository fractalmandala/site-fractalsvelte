<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIndicator, type ListData } from "@fractaldesign/negentropy-ui/listbox"
  import { Check } from "@lucide/svelte"

  type Plan = { id: string; price: number }

  const plans = [
    { value: { id: "hobby", price: 0 }, label: "Hobby", disabled: false },
    { value: { id: "pro", price: 20 }, label: "Pro", disabled: false },
    { value: { id: "team", price: 50 }, label: "Team", disabled: false },
    { value: { id: "enterprise", price: 200 }, label: "Enterprise", disabled: true },
  ] satisfies ListData<Plan>

  let planNote = $state("Pro, $20 a month")
</script>

<div class="flex w-full flex-col items-center gap-3">
  <div class="w-full max-w-64">
    <Listbox
      items={plans}
      defaultValue={plans[1].value}
      itemToValue={(plan: Plan) => plan.id}
      isItemEqualToValue={(plan: Plan, selected: Plan) => plan.id === selected.id}
      onValueChange={(plan: Plan | null) =>
        (planNote = plan ? `${plan.id}, $${plan.price} a month` : "No plan")}
      aria-label="Plan"
    >
      {#each plans as plan (plan.value.id)}
        <ListboxItem value={plan.value} disabled={plan.disabled}>
          {plan.label}
          <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
        </ListboxItem>
      {/each}
    </Listbox>
  </div>
  <p class="text-sm text-muted">{planNote}</p>
</div>
