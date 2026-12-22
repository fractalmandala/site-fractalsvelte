<script lang="ts">
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Switch } from "@fractaldesign/negentropy-ui/switch"
  import {
    Progress,
    ProgressLabel,
    ProgressValue,
    ProgressTrack,
    ProgressIndicator,
  } from "@fractaldesign/negentropy-ui/progress"

  let enabled = $state(true)
</script>

<div class="box gap-md wfull measure-sm">
  <div class="row wrap ycenter gap-md">
    <Button>Primary</Button>
    <Button tone="outline">Outline</Button>
    <Button tone="danger">Delete</Button>
  </div>
  <label class="row ycenter gap-md text-sm text-primary">
    <Switch bind:checked={enabled} />
    Enabled {enabled ? "yes" : "no"}
  </label>
  <Progress value={64}>
    <ProgressLabel>Upload progress</ProgressLabel>
    <ProgressValue />
    <ProgressTrack>
      <ProgressIndicator />
    </ProgressTrack>
  </Progress>
</div>
