<script lang="ts">
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
  import {
    OTPInput,
    OTPInputGroup,
    OTPInputSeparator,
    OTPInputSlot,
  } from "@fractaldesign/negentropy-ui/otp-input"
  import { Minus } from "@lucide/svelte"
</script>

<Field>
  <FieldLabel>Verification code</FieldLabel>
  <OTPInput maxLength={6}>
    <OTPInputGroup>
      {#each [0, 1, 2] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
    <OTPInputSeparator><Minus aria-hidden="true" /></OTPInputSeparator>
    <OTPInputGroup>
      {#each [3, 4, 5] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
  </OTPInput>
</Field>
