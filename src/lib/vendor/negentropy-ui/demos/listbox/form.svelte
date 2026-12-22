<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIndicator } from "@fractaldesign/negentropy-ui/listbox"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Check } from "@lucide/svelte"

  const toppings = [
    { value: "basil", label: "Basil" },
    { value: "cheese", label: "Extra cheese" },
    { value: "mushroom", label: "Mushroom" },
    { value: "olive", label: "Olive" },
    { value: "onion", label: "Onion" },
    { value: "pepper", label: "Pepper" },
  ]

  let orderLog = $state("Nothing ordered yet.")
</script>

<form
  class="flex w-full max-w-64 flex-col gap-3"
  onsubmit={(event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    orderLog = `Ordered ${data.getAll("toppings").join(", ") || "nothing"}`
  }}
>
  <Listbox multiple name="toppings" required defaultValue={["cheese"]} aria-label="Toppings">
    {#each toppings as item (item.value)}
      <ListboxItem value={item.value}>
        {item.label}
        <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
      </ListboxItem>
    {/each}
  </Listbox>
  <div class="flex gap-2">
    <Button size="sm" tone="outline" type="reset">Reset</Button>
    <Button size="sm" type="submit">Order</Button>
  </div>
  <p class="text-sm text-muted">{orderLog}</p>
</form>
