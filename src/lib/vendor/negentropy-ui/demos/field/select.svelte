<script lang="ts">
  import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldControl,
  } from "@fractaldesign/negentropy-ui/field"
</script>

<Field name="department">
  <FieldLabel>Department</FieldLabel>
  <FieldControl>
    {#snippet render({ props })}
      <select {...props}>
        <option value="design">Design</option>
        <option value="engineering">Engineering</option>
        <option value="support">Support</option>
      </select>
    {/snippet}
  </FieldControl>
  <FieldDescription>Who should see your request.</FieldDescription>
</Field>
