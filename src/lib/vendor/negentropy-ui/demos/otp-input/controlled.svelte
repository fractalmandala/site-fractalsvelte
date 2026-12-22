<script lang="ts">
  import {
    OTPInput,
    OTPInputGroup,
    OTPInputSlot,
    createOTPInputController,
  } from "@fractaldesign/negentropy-ui/otp-input"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let code = $state("")
  const otp = createOTPInputController()
</script>

<div class="flex flex-col items-start gap-3">
  <OTPInput bind:value={code} controller={otp} maxLength={6} aria-label="Verification code">
    <OTPInputGroup>
      {#each [0, 1, 2, 3, 4, 5] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
  </OTPInput>
  <p class="font-mono text-sm text-muted">value: {code || "(empty)"}</p>
  <div class="flex gap-2">
    <Button size="sm" tone="outline" onclick={() => otp.setValue("482913")}>Fill</Button>
    <Button size="sm" tone="outline" onclick={() => otp.clear()}>Clear</Button>
    <Button size="sm" tone="outline" onclick={() => otp.focus()}>Focus</Button>
  </div>
</div>
