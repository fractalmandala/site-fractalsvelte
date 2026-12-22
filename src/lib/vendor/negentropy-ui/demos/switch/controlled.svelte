<script lang="ts">
  import { Switch, SwitchThumb } from "@fractaldesign/negentropy-ui/switch"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let checked = $state(true)
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <Button size="sm" tone="outline" onclick={() => (checked = !checked)}>Toggle from outside</Button>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    Wi-Fi
    <Switch bind:checked>
      <SwitchThumb />
    </Switch>
  </label>
  <p class="text-sm text-muted">{checked ? "On" : "Off"}</p>
</div>
