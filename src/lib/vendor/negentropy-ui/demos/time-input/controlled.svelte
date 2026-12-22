<script lang="ts">
  import { TimeInput } from "@fractaldesign/negentropy-ui/time-input"
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let value = $state<string | null>("09:30")
</script>

<div class="flex w-full max-w-xs flex-col gap-3">
  <Button size="sm" tone="outline" onclick={() => (value = null)}>Clear</Button>
  <Field>
    <FieldLabel>Standup</FieldLabel>
    <TimeInput bind:value={value} />
  </Field>
  <p class="text-sm text-muted">value: {value ?? "null"}</p>
</div>
