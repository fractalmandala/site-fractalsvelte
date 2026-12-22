<script lang="ts">
  import { Heart } from "@lucide/svelte"
  import { Toggle, ToggleIcon } from "@fractaldesign/negentropy-ui/toggle"
</script>

<Toggle tone="ghost" size="icon" aria-label="Favorite">
  {#snippet render({ props, state })}
    <button {...props}>
      <ToggleIcon><Heart fill={state.pressed ? "currentColor" : "none"} /></ToggleIcon>
    </button>
  {/snippet}
</Toggle>
