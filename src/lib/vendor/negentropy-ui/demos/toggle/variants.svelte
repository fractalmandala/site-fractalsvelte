<script lang="ts">
  import { Pin } from "@lucide/svelte"
  import { Toggle, ToggleIcon } from "@fractaldesign/negentropy-ui/toggle"

  const tones = ["solid", "outline", "ghost"] as const
</script>

<div class="flex flex-col gap-3">
  {#each tones as tone (tone)}
    <div class="flex flex-wrap items-center gap-2">
      <span class="w-14 text-xs text-muted">{tone}</span>
      <Toggle {tone} size="sm" defaultPressed>Small</Toggle>
      <Toggle {tone} size="md">Medium</Toggle>
      <Toggle {tone} size="lg">Large</Toggle>
      <Toggle {tone} size="icon" aria-label="Pin">
        <ToggleIcon><Pin /></ToggleIcon>
      </Toggle>
    </div>
  {/each}
</div>
