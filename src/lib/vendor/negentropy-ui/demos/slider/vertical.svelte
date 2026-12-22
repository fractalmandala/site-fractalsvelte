<script lang="ts">
  import {
    Slider,
    SliderControl,
    SliderTrack,
    SliderIndicator,
    SliderThumb,
  } from "@fractaldesign/negentropy-ui/slider"
</script>

<div class="flex items-end gap-8">
  <div class="flex flex-col items-center gap-2">
    <Slider orientation="vertical" defaultValue={50}>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb aria-label="Bass" />
        </SliderTrack>
      </SliderControl>
    </Slider>
    <span class="text-sm text-muted">Bass</span>
  </div>
  <div class="flex flex-col items-center gap-2">
    <Slider orientation="vertical" defaultValue={25}>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb aria-label="Treble" />
        </SliderTrack>
      </SliderControl>
    </Slider>
    <span class="text-sm text-muted">Treble</span>
  </div>
</div>
