<script lang="ts">
  import {
    PasswordInput,
    PasswordInputControl,
    PasswordInputToggle,
    createPasswordInputController,
  } from "@fractaldesign/negentropy-ui/password-input"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Crosshair, Eye, EyeOff, Trash2, Wand2 } from "@lucide/svelte"

  const suggested = createPasswordInputController()
</script>

<div class="flex w-72 flex-col gap-3">
  <PasswordInput controller={suggested} autoComplete="new-password">
    <PasswordInputControl aria-label="New password" />
    <PasswordInputToggle aria-label="Show password">
      {#snippet children(state)}
        {#if state.visible}<EyeOff aria-hidden="true" />{:else}<Eye aria-hidden="true" />{/if}
      {/snippet}
    </PasswordInputToggle>
  </PasswordInput>
  <div class="flex flex-wrap gap-2">
    <Button
      size="sm"
      tone="outline"
      onclick={() => {
        suggested.setValue("plum-kettle-orbit-42")
        suggested.setVisible(true)
      }}
    >
      <Wand2 aria-hidden="true" /> Suggest
    </Button>
    <Button size="sm" tone="outline" onclick={() => suggested.toggleVisible()}>Toggle</Button>
    <Button size="sm" tone="outline" onclick={() => suggested.clear()}>
      <Trash2 aria-hidden="true" /> Clear
    </Button>
    <Button size="sm" tone="outline" onclick={() => suggested.focus()}>
      <Crosshair aria-hidden="true" /> Focus
    </Button>
  </div>
</div>
