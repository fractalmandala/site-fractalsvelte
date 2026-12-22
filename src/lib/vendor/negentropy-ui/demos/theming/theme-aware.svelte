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

<div class="flex w-full max-w-sm flex-col gap-4">
  <div class="flex flex-wrap items-center gap-3">
    <Button>Primary</Button>
    <Button tone="outline">Outline</Button>
    <Button tone="danger">Delete</Button>
  </div>
  <label class="flex items-center gap-3 text-sm text-fg">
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
