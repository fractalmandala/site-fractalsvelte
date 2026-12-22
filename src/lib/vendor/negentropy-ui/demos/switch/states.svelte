<script lang="ts">
  import { Switch, SwitchThumb } from "@fractaldesign/negentropy-ui/switch"
</script>

<div class="flex flex-col gap-3">
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    Disabled (always on)
    <Switch defaultChecked disabled><SwitchThumb /></Switch>
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    Read-only (managed elsewhere)
    <Switch name="encrypt" defaultChecked readOnly><SwitchThumb /></Switch>
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    Off and disabled
    <Switch disabled><SwitchThumb /></Switch>
  </label>
</div>
