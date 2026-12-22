<script lang="ts">
  import {
    PasswordInput,
    PasswordInputControl,
    PasswordInputToggle,
  } from "@fractaldesign/negentropy-ui/password-input"
  import { Eye, EyeOff } from "@lucide/svelte"
</script>

<div class="flex w-72 flex-col gap-1.5">
  <label for="wifi-password" class="text-sm font-medium text-fg">Wi-Fi password</label>
  <PasswordInput defaultVisible defaultValue="maple-orbit-42" autoComplete="new-password">
    <PasswordInputControl id="wifi-password" />
    <PasswordInputToggle aria-label="Show password">
      {#snippet children(state)}
        {#if state.visible}<EyeOff aria-hidden="true" />{:else}<Eye aria-hidden="true" />{/if}
      {/snippet}
    </PasswordInputToggle>
  </PasswordInput>
  <p class="text-sm text-muted">Guests read it from here, so it starts shown.</p>
</div>
