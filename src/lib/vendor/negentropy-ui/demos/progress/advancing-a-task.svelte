<script lang="ts">
  import {
    Progress,
    ProgressLabel,
    ProgressValue,
    ProgressTrack,
    ProgressIndicator,
  } from "@fractaldesign/negentropy-ui/progress"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const total = 5
  let uploaded = $state(1)
</script>

<div class="w-full max-w-sm space-y-3">
  <div class="flex gap-2">
    <Button size="sm" onclick={() => uploaded < total && uploaded++}>Upload next</Button>
    <Button size="sm" tone="outline" onclick={() => (uploaded = 0)}>Reset</Button>
  </div>
  <Progress value={(uploaded / total) * 100}>
    <ProgressLabel>Uploading photos</ProgressLabel>
    <ProgressValue />
    <ProgressTrack>
      <ProgressIndicator />
    </ProgressTrack>
  </Progress>
</div>
