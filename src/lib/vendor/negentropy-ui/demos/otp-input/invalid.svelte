<script lang="ts">
  import { Field, FieldLabel, FieldError } from "@fractaldesign/negentropy-ui/field"
  import { OTPInput, OTPInputGroup, OTPInputSlot } from "@fractaldesign/negentropy-ui/otp-input"

  let expired = $state(true)
</script>

<Field invalid={expired}>
  <FieldLabel>Verification code</FieldLabel>
  <OTPInput defaultValue="482913" onValueChange={() => (expired = false)}>
    <OTPInputGroup>
      {#each [0, 1, 2, 3, 4, 5] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
  </OTPInput>
  <FieldError>That code has expired. Request a new one.</FieldError>
</Field>
