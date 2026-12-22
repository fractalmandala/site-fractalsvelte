<script lang="ts">
  import {
    Autocomplete,
    AutocompleteLabel,
    AutocompleteInput,
    AutocompleteContent,
    AutocompleteList,
    AutocompleteItem,
    AutocompleteEmpty,
  } from "@fractaldesign/negentropy-ui/autocomplete"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const fruits = [
    "Apple",
    "Apricot",
    "Avocado",
    "Banana",
    "Blackberry",
    "Blueberry",
    "Cherry",
    "Grape",
    "Lemon",
    "Mango",
    "Orange",
    "Peach",
    "Pear",
    "Pineapple",
    "Strawberry",
  ]

  let fruitText = $state("")
  let fruitOpen = $state(false)

  function limitText(next: string, details: { reason: string; cancel: () => void }) {
    if (next.length > 12) details.cancel()
  }
</script>

<div class="flex w-full flex-col items-center gap-4">
  <div class="flex gap-2">
    <Button size="sm" tone="outline" onclick={() => (fruitText = "Mango")}>Fill in Mango</Button>
    <Button size="sm" tone="outline" onclick={() => (fruitOpen = !fruitOpen)}>Toggle suggestions</Button>
  </div>
  <div class="w-full max-w-72">
    <Autocomplete bind:value={fruitText} bind:open={fruitOpen} onValueChange={limitText}>
      <AutocompleteLabel>Fruit, 12 characters at most</AutocompleteLabel>
      <AutocompleteInput />
      <AutocompleteContent>
        <AutocompleteEmpty>No fruits found.</AutocompleteEmpty>
        <AutocompleteList>
          {#each fruits as item (item)}
            <AutocompleteItem value={item}>{item}</AutocompleteItem>
          {/each}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  </div>
  <p class="text-sm text-muted">text: {fruitText || "empty"} · open: {fruitOpen}</p>
</div>
