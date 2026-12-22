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
    <Slider
      defaultValue={[25, 75]}
      step={5}
      format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
    >
      <div class="flex items-center justify-between">
        <FieldLabel>Price</FieldLabel>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb index={0} aria-label="Minimum price" />
          <SliderThumb index={1} aria-label="Maximum price" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  </Field>
</div>
