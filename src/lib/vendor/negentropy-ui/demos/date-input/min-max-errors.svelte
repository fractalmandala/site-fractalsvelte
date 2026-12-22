<script lang="ts">
  import { DateInput } from "@fractaldesign/negentropy-ui/date-input"
  import { Field, FieldLabel, FieldDescription, FieldError } from "@fractaldesign/negentropy-ui/field"
</script>

<div class="w-full max-w-xs">
  <Field>
    <FieldLabel>Check-in</FieldLabel>
    <DateInput min="2026-01-01" max="2026-12-31" defaultValue="2026-06-15" />
    <FieldDescription>Any day in 2026. Step the year to 2027 to see it turn invalid.</FieldDescription>
    <FieldError />
  </Field>
</div>
