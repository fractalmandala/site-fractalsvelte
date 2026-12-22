<script lang="ts">
  import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldError,
    FieldControl,
  } from "@fractaldesign/negentropy-ui/field"
</script>

<Field name="username">
  <FieldLabel>Username</FieldLabel>
  <FieldControl autocomplete="username" required />
  <FieldDescription>This is your public name.</FieldDescription>
  <FieldError />
</Field>
