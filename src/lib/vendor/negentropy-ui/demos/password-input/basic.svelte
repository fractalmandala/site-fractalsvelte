<script lang="ts">
  import {
    PasswordInput,
    PasswordInputControl,
    PasswordInputToggle,
  } from "@fractaldesign/negentropy-ui/password-input"
  import { Eye, EyeOff } from "@lucide/svelte"
</script>

<div class="flex w-72 flex-col gap-1.5">
  <label for="basic-password" class="text-sm font-medium text-fg">Password</label>
  <PasswordInput name="password">
    <PasswordInputControl id="basic-password" />
    <PasswordInputToggle aria-label="Show password">
      {#snippet children(state)}
        {#if state.visible}
          <EyeOff aria-hidden="true" />
        {:else}
          <Eye aria-hidden="true" />
        {/if}
      {/snippet}
    </PasswordInputToggle>
  </PasswordInput>
  <p class="text-sm text-muted">Use at least 8 characters.</p>
</div>
