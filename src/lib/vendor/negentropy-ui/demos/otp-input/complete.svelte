<script lang="ts">
  import { OTPInput, OTPInputGroup, OTPInputSlot } from "@fractaldesign/negentropy-ui/otp-input"

  let committed = $state("")
</script>

<div class="flex flex-col items-start gap-3">
  <OTPInput
    maxLength={6}
    aria-label="Verification code"
    onValueCommit={(value) => (committed = value)}
  >
    <OTPInputGroup>
      {#each [0, 1, 2, 3, 4, 5] as index (index)}<OTPInputSlot {index} />{/each}
    </OTPInputGroup>
  </OTPInput>
  {#if committed}
    <p class="text-sm text-success">Checking {committed}</p>
  {:else}
    <p class="text-sm text-muted">Fill every slot to commit the code.</p>
  {/if}
</div>
