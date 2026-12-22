<script lang="ts">
  import {
    Progress,
    ProgressLabel,
    ProgressValue,
    ProgressTrack,
    ProgressIndicator,
  } from "@fractaldesign/negentropy-ui/progress"
</script>

<div class="w-full max-w-sm">
  <Progress value={3} min={1} max={5}>
    <ProgressLabel>Account setup, step 3 of 5</ProgressLabel>
    <ProgressValue />
    <ProgressTrack><ProgressIndicator /></ProgressTrack>
  </Progress>
</div>
