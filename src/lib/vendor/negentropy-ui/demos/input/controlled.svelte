<script lang="ts">
  import { Input } from "@fractaldesign/negentropy-ui/input"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { RotateCcw } from "@lucide/svelte"

  let name = $state("Hollis Grant")
</script>

<div class="flex w-64 flex-col gap-1.5">
  <label for="controlled-name" class="text-sm font-medium text-fg">Name</label>
  <Input id="controlled-name" bind:value={name} />
  <p class="text-sm text-muted">Hello, {name || "stranger"}.</p>
  <Button size="sm" tone="outline" onclick={() => (name = "")}>
    <RotateCcw aria-hidden="true" /> Reset
  </Button>
</div>
