<script lang="ts">
  import { OTPInput, OTPInputGroup, OTPInputSlot } from "@fractaldesign/negentropy-ui/otp-input"
</script>

<div class="flex flex-col items-start gap-4">
  <OTPInput disabled defaultValue="1234" maxLength={4} aria-label="Disabled code">
    <OTPInputGroup>
      {#each [0, 1, 2, 3] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
  </OTPInput>
  <OTPInput readOnly defaultValue="6543" maxLength={4} aria-label="Read-only code">
    <OTPInputGroup>
      {#each [0, 1, 2, 3] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
  </OTPInput>
</div>
