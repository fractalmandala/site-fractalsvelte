<script lang="ts">
  import { TimeInput } from "@fractaldesign/negentropy-ui/time-input"
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
</script>

<div class="w-full max-w-xs">
  <div class="flex flex-col gap-4">
    <Field>
      <FieldLabel>12-hour clock</FieldLabel>
      <TimeInput hourCycle={12} defaultValue="18:45" />
    </Field>
    <Field>
      <FieldLabel>24-hour clock</FieldLabel>
      <TimeInput hourCycle={24} defaultValue="18:45" />
    </Field>
    <Field>
      <FieldLabel>With seconds</FieldLabel>
      <TimeInput granularity="second" hourCycle={24} defaultValue="18:45:30" />
    </Field>
  </div>
</div>
