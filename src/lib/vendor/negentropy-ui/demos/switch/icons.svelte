<script lang="ts">
  import { Switch, SwitchThumb } from "@fractaldesign/negentropy-ui/switch"
  import { Moon, Sun } from "@lucide/svelte"
</script>

<label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
  Dark mode
  <Switch size="lg">
    <SwitchThumb>
      {#snippet children(state)}
        {#if state.checked}<Moon aria-hidden="true" />{:else}<Sun aria-hidden="true" />{/if}
      {/snippet}
    </SwitchThumb>
  </Switch>
</label>
