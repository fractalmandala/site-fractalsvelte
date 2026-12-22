<script lang="ts">
  import { Field, FieldLabel, FieldDescription } from "@fractaldesign/negentropy-ui/field"
  import {
    OTPInput,
    OTPInputGroup,
    OTPInputSeparator,
    OTPInputSlot,
  } from "@fractaldesign/negentropy-ui/otp-input"
  import { Minus } from "@lucide/svelte"
</script>

<Field>
  <FieldLabel>Recovery code</FieldLabel>
  <OTPInput maxLength={8} pattern="alphanumeric">
    <OTPInputGroup>
      {#each [0, 1, 2, 3] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
    <OTPInputSeparator><Minus aria-hidden="true" /></OTPInputSeparator>
    <OTPInputGroup>
      {#each [4, 5, 6, 7] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
  </OTPInput>
  <FieldDescription>Type letters and digits, or paste ab12-cd34.</FieldDescription>
</Field>
