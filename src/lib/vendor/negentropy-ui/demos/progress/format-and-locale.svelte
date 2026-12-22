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
  <Progress value={120} max={250} format={{ style: "unit", unit: "gigabyte" }}>
    <ProgressLabel>Download</ProgressLabel>
    <ProgressValue />
    <ProgressTrack><ProgressIndicator /></ProgressTrack>
  </Progress>
  <Progress value={45} max={60} format={(minutes) => `${60 - minutes} min left`}>
    <ProgressLabel>Backup</ProgressLabel>
    <ProgressValue />
    <ProgressTrack><ProgressIndicator /></ProgressTrack>
  </Progress>
  <Progress value={40} locale="de-DE">
    <ProgressLabel>Synchronisierung</ProgressLabel>
    <ProgressValue />
    <ProgressTrack><ProgressIndicator /></ProgressTrack>
  </Progress>
</div>
