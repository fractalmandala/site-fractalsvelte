<script lang="ts">
  import { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator } from "@fractaldesign/negentropy-ui/meter"
</script>

<div class="w-full max-w-sm">
  <Meter value={68}>
    <MeterLabel>Storage used</MeterLabel>
    <MeterValue />
    <MeterTrack>
      <MeterIndicator />
    </MeterTrack>
  </Meter>
</div>
