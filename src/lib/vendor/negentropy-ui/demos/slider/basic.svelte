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
    <Slider defaultValue={75}>
      <div class="flex items-center justify-between">
        <FieldLabel>Volume</FieldLabel>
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
