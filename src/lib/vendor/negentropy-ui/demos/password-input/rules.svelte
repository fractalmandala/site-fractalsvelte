<script lang="ts">
  import {
    PasswordInput,
    PasswordInputControl,
    PasswordInputToggle,
  } from "@fractaldesign/negentropy-ui/password-input"
  import { Check, Eye, EyeOff, X } from "@lucide/svelte"

  const rules = [
    { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
    { label: "A number", test: (p: string) => /\d/.test(p) },
    {
      label: "An uppercase and a lowercase letter",
      test: (p: string) => /[a-z]/.test(p) && /[A-Z]/.test(p),
    },
  ]

  let newPassword = $state("")
</script>

<div class="flex w-72 flex-col gap-1.5">
  <label for="new-password" class="text-sm font-medium text-fg">Create a password</label>
  <PasswordInput bind:value={newPassword} autoComplete="new-password">
    <PasswordInputControl id="new-password" />
    <PasswordInputToggle aria-label="Show password">
      {#snippet children(state)}
        {#if state.visible}<EyeOff aria-hidden="true" />{:else}<Eye aria-hidden="true" />{/if}
      {/snippet}
    </PasswordInputToggle>
  </PasswordInput>
  <ul class="flex flex-col gap-1 text-sm" aria-label="Password requirements">
    {#each rules as rule (rule.label)}
      <li
        class="flex items-center gap-2"
        class:text-success={rule.test(newPassword)}
        class:text-muted={!rule.test(newPassword)}
      >
        {#if rule.test(newPassword)}
          <Check class="size-3.5" aria-hidden="true" />
          <span class="sr-only">Done:</span>
        {:else}
          <X class="size-3.5" aria-hidden="true" />
          <span class="sr-only">To do:</span>
        {/if}
        {rule.label}
      </li>
    {/each}
  </ul>
</div>
