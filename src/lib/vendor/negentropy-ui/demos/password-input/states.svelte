<script lang="ts">
  import {
    PasswordInput,
    PasswordInputControl,
    PasswordInputToggle,
  } from "@fractaldesign/negentropy-ui/password-input"
  import { Eye, EyeOff } from "@lucide/svelte"
</script>

<div class="flex w-72 flex-col gap-4">
  <div class="flex flex-col gap-1.5">
    <label for="disabled-password" class="text-sm font-medium text-fg">Managed password</label>
    <PasswordInput defaultValue="hunter22" disabled>
      <PasswordInputControl id="disabled-password" />
      <PasswordInputToggle aria-label="Show password">
        {#snippet children(state)}
          {#if state.visible}<EyeOff aria-hidden="true" />{:else}<Eye aria-hidden="true" />{/if}
        {/snippet}
      </PasswordInputToggle>
    </PasswordInput>
  </div>
  <div class="flex flex-col gap-1.5">
    <label for="readonly-key" class="text-sm font-medium text-fg">Recovery key</label>
    <PasswordInput readOnly defaultValue="7Hq2-vX9p-Lm4c" autoComplete="off">
      <PasswordInputControl id="readonly-key" />
      <PasswordInputToggle aria-label="Show recovery key">
        {#snippet children(state)}
          {#if state.visible}<EyeOff aria-hidden="true" />{:else}<Eye aria-hidden="true" />{/if}
        {/snippet}
      </PasswordInputToggle>
    </PasswordInput>
  </div>
</div>
