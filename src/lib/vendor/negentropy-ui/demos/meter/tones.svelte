<script lang="ts">
  import { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator } from "@fractaldesign/negentropy-ui/meter"
</script>

<div class="w-full max-w-sm space-y-4">
  <Meter value={35}>
    <MeterLabel>CPU</MeterLabel>
    <MeterValue />
    <MeterTrack><MeterIndicator tone="accent" /></MeterTrack>
  </Meter>
  <Meter value={52}>
    <MeterLabel>Memory</MeterLabel>
    <MeterValue />
    <MeterTrack><MeterIndicator tone="success" /></MeterTrack>
  </Meter>
  <Meter value={78}>
    <MeterLabel>Disk</MeterLabel>
    <MeterValue />
    <MeterTrack><MeterIndicator tone="warning" /></MeterTrack>
  </Meter>
  <Meter value={94}>
    <MeterLabel>Quota</MeterLabel>
    <MeterValue />
    <MeterTrack><MeterIndicator tone="danger" /></MeterTrack>
  </Meter>
</div>
