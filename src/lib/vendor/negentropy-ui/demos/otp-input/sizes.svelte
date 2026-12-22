<script lang="ts">
  import { OTPInput, OTPInputGroup, OTPInputSlot } from "@fractaldesign/negentropy-ui/otp-input"
</script>

<div class="flex flex-col items-start gap-4">
  <OTPInput size="sm" maxLength={4} aria-label="Small code">
    <OTPInputGroup>
      {#each [0, 1, 2, 3] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
  </OTPInput>
  <OTPInput size="md" maxLength={4} aria-label="Medium code">
    <OTPInputGroup>
      {#each [0, 1, 2, 3] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
  </OTPInput>
  <OTPInput size="lg" maxLength={4} aria-label="Large code">
    <OTPInputGroup>
      {#each [0, 1, 2, 3] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
  </OTPInput>
</div>
