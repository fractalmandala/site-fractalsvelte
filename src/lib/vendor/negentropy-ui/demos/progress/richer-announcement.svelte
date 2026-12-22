<script lang="ts">
  import {
    Progress,
    ProgressLabel,
    ProgressValue,
    ProgressTrack,
    ProgressIndicator,
    type GaugeLabelDetails,
  } from "@fractaldesign/negentropy-ui/progress"

  const valueLabel = (value: number | null, details: GaugeLabelDetails) =>
    `${value} of ${details.max} files, ${details.formatted}`
</script>

<div class="w-full max-w-sm">
  <Progress value={3} max={12} getValueLabel={valueLabel}>
    <ProgressLabel>Copying files</ProgressLabel>
    <ProgressValue>3 of 12</ProgressValue>
    <ProgressTrack><ProgressIndicator /></ProgressTrack>
  </Progress>
</div>
