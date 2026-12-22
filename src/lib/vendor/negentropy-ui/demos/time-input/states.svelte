<script lang="ts">
  import { TimeInput } from "@fractaldesign/negentropy-ui/time-input"
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
</script>

<div class="w-full max-w-xs">
  <div class="flex flex-col gap-4">
    <Field>
      <FieldLabel>Disabled</FieldLabel>
      <TimeInput defaultValue="09:30" disabled />
    </Field>
    <Field>
      <FieldLabel>Read-only</FieldLabel>
      <TimeInput defaultValue="09:30" readOnly />
    </Field>
    <Field>
      <FieldLabel>Required</FieldLabel>
      <TimeInput name="slot" required />
    </Field>
  </div>
</div>
