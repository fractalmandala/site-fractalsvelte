<script lang="ts">
  import {
    Autocomplete,
    AutocompleteLabel,
    AutocompleteInput,
    AutocompleteContent,
    AutocompleteList,
    AutocompleteItem,
    AutocompleteEmpty,
    AutocompleteStatus,
  } from "@fractaldesign/negentropy-ui/autocomplete"

  const cities = [
    "Amsterdam",
    "Athens",
    "Barcelona",
    "Berlin",
    "Boston",
    "Brussels",
    "Cairo",
    "Chicago",
    "Copenhagen",
    "Dublin",
    "Lisbon",
    "London",
    "Los Angeles",
    "Madrid",
    "Paris",
    "Prague",
    "Rome",
    "Seoul",
    "Tokyo",
  ]

  let cityQuery = $state("")
  let cityResults = $state<string[]>([])
  let cityStatus = $state<"idle" | "loading" | "error">("idle")

  $effect(() => {
    const text = cityQuery.trim().toLowerCase()
    if (!text) {
      cityResults = []
      cityStatus = "idle"
      return
    }
    cityStatus = "loading"
    const timer = setTimeout(() => {
      cityResults = cities.filter((city) => city.toLowerCase().startsWith(text))
      cityStatus = "idle"
    }, 350)
    return () => clearTimeout(timer)
  })
</script>

<div class="w-full max-w-72">
  <Autocomplete
    items={cityResults}
    filter={false}
    status={cityStatus}
    onValueChange={(text) => (cityQuery = text)}
  >
    <AutocompleteLabel>City</AutocompleteLabel>
    <AutocompleteInput />
    <AutocompleteContent>
      <AutocompleteStatus>
        {#snippet children(state)}
          {state.loading
            ? "Searching…"
            : state.count
              ? `${state.count} ${state.count === 1 ? "city" : "cities"}`
              : ""}
        {/snippet}
      </AutocompleteStatus>
      <AutocompleteEmpty>
        {#snippet children(state)}
          {#if state.empty && !state.loading}No cities start with “{state.query}”.{/if}
        {/snippet}
      </AutocompleteEmpty>
      <AutocompleteList>
        {#snippet children(state)}
          {#each state.items as string[] as city (city)}
            <AutocompleteItem value={city}>{city}</AutocompleteItem>
          {/each}
        {/snippet}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
</div>
