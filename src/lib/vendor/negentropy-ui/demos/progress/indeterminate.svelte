<script lang="ts">
  import {
    Progress,
    ProgressLabel,
    ProgressTrack,
    ProgressIndicator,
  } from "@fractaldesign/negentropy-ui/progress"
</script>

<div class="w-full max-w-sm">
  <Progress value={null}>
    <ProgressLabel>Connecting to server</ProgressLabel>
    <ProgressTrack>
      <ProgressIndicator />
    </ProgressTrack>
  </Progress>
</div>
