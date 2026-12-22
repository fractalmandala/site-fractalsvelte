<script lang="ts">
  import { Switch } from "@fractaldesign/negentropy-ui/switch"

  let notifications = $state(true)
</script>

<label class="flex items-center gap-3 text-sm text-fg">
  <Switch bind:checked={notifications} />
  Notifications {notifications ? "on" : "off"}
</label>
