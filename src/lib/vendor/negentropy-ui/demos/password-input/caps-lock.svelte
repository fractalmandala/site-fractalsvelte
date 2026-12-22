<script lang="ts">
  import {
    PasswordInput,
    PasswordInputControl,
    PasswordInputToggle,
  } from "@fractaldesign/negentropy-ui/password-input"
  import { Eye, EyeOff, Lock } from "@lucide/svelte"
</script>

<div class="flex w-72 flex-col gap-1.5">
  <label for="caps-password" class="text-sm font-medium text-fg">Password</label>
  <PasswordInput>
    {#snippet children(state)}
      <PasswordInputControl id="caps-password" />
      <span class="flex w-4 shrink-0 items-center justify-center text-warning">
        {#if state.capsLock}<Lock class="size-3.5" aria-hidden="true" />{/if}
      </span>
      <PasswordInputToggle aria-label="Show password">
        {#snippet children(toggle)}
          {#if toggle.visible}<EyeOff aria-hidden="true" />{:else}<Eye aria-hidden="true" />{/if}
        {/snippet}
      </PasswordInputToggle>
    {/snippet}
  </PasswordInput>
  <p class="text-sm text-muted">Focus the field and press Caps Lock to see the warning.</p>
</div>
