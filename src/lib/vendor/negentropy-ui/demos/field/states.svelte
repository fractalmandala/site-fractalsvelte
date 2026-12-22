<script lang="ts">
  import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldControl,
  } from "@fractaldesign/negentropy-ui/field"
</script>

<Field name="nickname">
  <FieldLabel>Nickname</FieldLabel>
  <FieldControl required />
  <FieldDescription>A required control marks every part with data-required.</FieldDescription>
</Field>
<Field name="legacy" disabled>
  <FieldLabel>Legacy ID</FieldLabel>
  <FieldControl value="4815162342" />
  <FieldDescription>A disabled field disables its control.</FieldDescription>
</Field>
