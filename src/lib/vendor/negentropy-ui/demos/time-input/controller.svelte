<script lang="ts">
  import { TimeInput, createTimeInputController } from "@fractaldesign/negentropy-ui/time-input"
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const opens = createTimeInputController()
</script>

<div class="flex w-full max-w-xs flex-col gap-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => opens.setValue("08:00")}>Open at 8</Button>
    <Button size="sm" tone="outline" onclick={() => opens.focus("minute")}>Edit Minutes</Button>
    <Button size="sm" tone="outline" onclick={() => opens.clear()}>Clear</Button>
  </div>
  <Field>
    <FieldLabel>Opening hour</FieldLabel>
    <TimeInput controller={opens} hourCycle={24} />
  </Field>
</div>
