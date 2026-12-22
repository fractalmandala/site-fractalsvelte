<script lang="ts">
  import { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator } from "@fractaldesign/negentropy-ui/meter"
</script>

<div class="w-full max-w-sm">
  <Meter
    value={750}
    max={1000}
    getValueLabel={(value, details) =>
      `${value} of ${details.max} requests, ${details.formatted}`}
  >
    <MeterLabel>API requests</MeterLabel>
    <MeterValue>
      {#snippet children(state)}{state.text} used{/snippet}
    </MeterValue>
    <MeterTrack>
      <MeterIndicator />
    </MeterTrack>
  </Meter>
</div>
