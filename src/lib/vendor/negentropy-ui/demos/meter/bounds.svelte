<script lang="ts">
  import { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator } from "@fractaldesign/negentropy-ui/meter"
</script>

<div class="w-full max-w-sm">
  <Meter value={720} min={300} max={850} format={{ style: "decimal" }}>
    <MeterLabel>Credit score</MeterLabel>
    <MeterValue />
    <MeterTrack>
      <MeterIndicator />
    </MeterTrack>
  </Meter>
</div>
