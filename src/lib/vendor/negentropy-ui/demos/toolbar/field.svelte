<script lang="ts">
  import { Search } from "@lucide/svelte"
  import { Toolbar, ToolbarButton, ToolbarInput, ToolbarSeparator } from "@fractaldesign/negentropy-ui/toolbar"

  let query = $state("")

  function onInput(event: Event & { currentTarget: HTMLInputElement }) {
    query = event.currentTarget.value
  }
</script>

<div class="flex flex-col items-center gap-3">
  <Toolbar aria-label="Find">
    <ToolbarButton aria-label="Search" onclick={() => (query = "")}>
      <Search aria-hidden="true" />
    </ToolbarButton>
    <ToolbarSeparator />
    <ToolbarInput aria-label="Find in document" value={query} oninput={onInput} />
    <ToolbarButton disabled={!query} onclick={() => (query = "")}>Clear</ToolbarButton>
  </Toolbar>
  <p class="font-mono text-xs text-muted">{query || "nothing typed yet"}</p>
</div>
