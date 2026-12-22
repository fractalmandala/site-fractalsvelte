<script lang="ts">
  import { Switch } from "@fractaldesign/negentropy-ui/switch"

  let notifications = $state(true)
</script>

<label class="row ycenter gap-md text-sm text-primary">
  <Switch bind:checked={notifications} />
  Notifications {notifications ? "on" : "off"}
</label>
