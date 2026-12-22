<script lang="ts">
  import { Star } from "@lucide/svelte"
  import { Toggle, ToggleIcon, createToggleController } from "@fractaldesign/negentropy-ui/toggle"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let starred = $state(false)
  const star = createToggleController()
</script>

<div class="flex flex-wrap items-center gap-3">
  <Toggle size="icon" aria-label="Star" bind:pressed={starred} controller={star}>
    <ToggleIcon><Star fill={starred ? "currentColor" : "none"} /></ToggleIcon>
  </Toggle>
  <Button size="sm" tone="outline" onclick={() => star.toggle()}>Toggle star</Button>
  <span class="text-sm text-muted">{starred ? "Starred" : "Not starred"}</span>
</div>
