<script lang="ts">
  import {
    PasswordInput,
    PasswordInputControl,
    PasswordInputToggle,
  } from "@fractaldesign/negentropy-ui/password-input"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Eye, EyeOff } from "@lucide/svelte"

  let password = $state("")
  let visible = $state(false)
</script>

<div class="flex w-72 flex-col gap-1.5">
  <label for="controlled-password" class="text-sm font-medium text-fg">Password</label>
  <PasswordInput bind:value={password} bind:visible={visible}>
    <PasswordInputControl id="controlled-password" />
    <PasswordInputToggle aria-label="Show password">
      {#snippet children(state)}
        {#if state.visible}<EyeOff aria-hidden="true" />{:else}<Eye aria-hidden="true" />{/if}
      {/snippet}
    </PasswordInputToggle>
  </PasswordInput>
  <p class="text-sm text-muted">
    {password.length} characters, {visible ? "shown" : "hidden"}.
  </p>
  <Button size="sm" tone="outline" onclick={() => (visible = !visible)}>
    Toggle from outside
  </Button>
</div>
