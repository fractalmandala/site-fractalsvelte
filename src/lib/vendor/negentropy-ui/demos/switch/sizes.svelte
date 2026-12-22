<script lang="ts">
  import { Switch, SwitchThumb } from "@fractaldesign/negentropy-ui/switch"
</script>

<div class="flex flex-col gap-3">
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    Small
    <Switch size="sm" defaultChecked><SwitchThumb /></Switch>
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    Medium
    <Switch size="md" defaultChecked><SwitchThumb /></Switch>
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    Large
    <Switch size="lg" defaultChecked><SwitchThumb /></Switch>
  </label>
</div>
