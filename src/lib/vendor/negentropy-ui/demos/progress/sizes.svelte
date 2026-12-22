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
  <Progress value={35}>
    <ProgressLabel>Thin</ProgressLabel>
    <ProgressValue />
    <ProgressTrack size="sm"><ProgressIndicator /></ProgressTrack>
  </Progress>
  <Progress value={55}>
    <ProgressLabel>Default</ProgressLabel>
    <ProgressValue />
    <ProgressTrack><ProgressIndicator /></ProgressTrack>
  </Progress>
  <Progress value={80}>
    <ProgressLabel>Chunky</ProgressLabel>
    <ProgressValue />
    <ProgressTrack size="lg"><ProgressIndicator /></ProgressTrack>
  </Progress>
</div>
