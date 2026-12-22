<script lang="ts">
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
  import {
    Slider,
    SliderControl,
    SliderTrack,
    SliderIndicator,
    SliderThumb,
    SliderValue,
  } from "@fractaldesign/negentropy-ui/slider"
</script>

<div class="w-full max-w-sm">
  <Field>
    <Slider defaultValue={0.6} min={0} max={1} step={0.01} format={{ style: "percent" }}>
      <div class="flex items-center justify-between">
        <FieldLabel>Opacity</FieldLabel>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb />
        </SliderTrack>
      </SliderControl>
    </Slider>
  </Field>
</div>
