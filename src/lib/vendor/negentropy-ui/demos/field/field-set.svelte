<script lang="ts">
  import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldControl,
    FieldSet,
    FieldLegend,
    FieldGroup,
  } from "@fractaldesign/negentropy-ui/field"

  let sameAsShipping = $state(false)
</script>

<label class="flex items-center gap-2 text-sm text-fg">
  <input type="checkbox" bind:checked={sameAsShipping} />
  Billing is the same as shipping
</label>
<FieldSet disabled={sameAsShipping}>
  <FieldLegend>Billing address</FieldLegend>
  <FieldDescription>We need your address to deliver your order.</FieldDescription>
  <FieldGroup>
    <Field name="billing-street">
      <FieldLabel>Street address</FieldLabel>
      <FieldControl autocomplete="billing street-address" />
    </Field>
    <Field name="billing-city">
      <FieldLabel>City</FieldLabel>
      <FieldControl autocomplete="billing address-level2" />
    </Field>
  </FieldGroup>
</FieldSet>
