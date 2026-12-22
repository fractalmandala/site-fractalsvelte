<script lang="ts">
  import {
    Progress,
    ProgressLabel,
    ProgressValue,
    ProgressTrack,
    ProgressIndicator,
  } from "@fractaldesign/negentropy-ui/progress"
</script>

<div class="w-full max-w-sm space-y-4">
  <Progress value={92}>
    <ProgressLabel>Build</ProgressLabel>
    <ProgressValue />
    <ProgressTrack tone="success"><ProgressIndicator /></ProgressTrack>
  </Progress>
  <Progress value={48}>
    <ProgressLabel>Disk almost full</ProgressLabel>
    <ProgressValue />
    <ProgressTrack tone="warning"><ProgressIndicator /></ProgressTrack>
  </Progress>
  <Progress value={18}>
    <ProgressLabel>Retry budget</ProgressLabel>
    <ProgressValue />
    <ProgressTrack tone="danger"><ProgressIndicator /></ProgressTrack>
  </Progress>
</div>
