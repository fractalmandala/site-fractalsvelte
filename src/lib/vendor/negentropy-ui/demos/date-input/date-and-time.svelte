<script lang="ts">
  import { DateInput } from "@fractaldesign/negentropy-ui/date-input"
  import { Field, FieldLabel, FieldDescription } from "@fractaldesign/negentropy-ui/field"
</script>

<div class="w-full max-w-xs">
  <Field>
    <FieldLabel>Departure</FieldLabel>
    <DateInput granularity="minute" defaultValue="2026-11-02T14:30" />
    <FieldDescription>Tab through the date, then the time. Type P or A in the last segment.</FieldDescription>
  </Field>
</div>
