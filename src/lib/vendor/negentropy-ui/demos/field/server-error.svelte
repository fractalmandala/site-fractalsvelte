<script lang="ts">
  import {
    Field,
    FieldLabel,
    FieldError,
    FieldControl,
  } from "@fractaldesign/negentropy-ui/field"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let serverError = $state<string | null>(null)
</script>

<Field name="email" invalid={serverError ? true : undefined}>
  <FieldLabel>Email</FieldLabel>
  <FieldControl type="email" required oninput={() => (serverError = null)} />
  <FieldError match="valueMissing">Enter your email address.</FieldError>
  {#if serverError}
    <FieldError match>{serverError}</FieldError>
  {/if}
</Field>
<Button
  tone="outline"
  size="sm"
  onclick={() => (serverError = "That address is already registered.")}
>
  Reject from server
</Button>
