<script lang="ts">
  import {
    Slider,
    SliderControl,
    SliderTrack,
    SliderIndicator,
    SliderThumb,
    SliderValue,
  } from "@fractaldesign/negentropy-ui/slider"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let brightness = $state(60)
</script>

<div class="w-full max-w-sm space-y-3">
  <Button size="sm" tone="outline" onclick={() => (brightness = 60)}>Reset</Button>
  <Slider bind:value={brightness} min={0} max={100} step={5}>
    <div class="flex items-center justify-between">
      <span class="text-sm text-fg">Brightness</span>
      <SliderValue />
    </div>
    <SliderControl>
      <SliderTrack>
        <SliderIndicator />
        <SliderThumb aria-label="Brightness" />
      </SliderTrack>
    </SliderControl>
  </Slider>
</div>
