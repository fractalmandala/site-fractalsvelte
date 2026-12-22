<script lang="ts">
  import { DateInput, createDateInputController } from "@fractaldesign/negentropy-ui/date-input"
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const publish = createDateInputController()
</script>

<div class="flex w-full max-w-xs flex-col gap-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => publish.setValue("2026-12-25")}>Christmas</Button>
    <Button size="sm" tone="outline" onclick={() => publish.focus("year")}>Edit Year</Button>
    <Button size="sm" tone="outline" onclick={() => publish.clear()}>Clear</Button>
  </div>
  <Field>
    <FieldLabel>Publish on</FieldLabel>
    <DateInput controller={publish} />
  </Field>
</div>
