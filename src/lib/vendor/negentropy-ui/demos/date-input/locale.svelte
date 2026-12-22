<script lang="ts">
  import { DateInput } from "@fractaldesign/negentropy-ui/date-input"
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
</script>

<div class="w-full max-w-xs">
  <div class="flex flex-col gap-4">
    <Field>
      <FieldLabel>Date (en-GB)</FieldLabel>
      <DateInput locale="en-GB" defaultValue="2026-11-02" />
    </Field>
    <Field>
      <FieldLabel>Datum (de-DE)</FieldLabel>
      <DateInput locale="de-DE" defaultValue="2026-11-02" />
    </Field>
    <Field>
      <FieldLabel>日付 (ja-JP)</FieldLabel>
      <DateInput locale="ja-JP" defaultValue="2026-11-02" />
    </Field>
  </div>
</div>
