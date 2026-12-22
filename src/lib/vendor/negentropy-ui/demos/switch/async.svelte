<script lang="ts">
  import { LoaderCircle } from "@lucide/svelte"
  import { Switch, SwitchThumb } from "@fractaldesign/negentropy-ui/switch"

  let saving = $state(false)

  function save() {
    saving = true
    setTimeout(() => (saving = false), 900)
  }
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    Two-factor authentication
    <Switch
      size="lg"
      defaultChecked
      aria-busy={saving}
      onCheckedChange={(_next, details) => {
        if (saving) {
          details.cancel()
          return
        }
        save()
      }}
    >
      <SwitchThumb>
        {#if saving}<LoaderCircle class="animate-spin" aria-hidden="true" />{/if}
      </SwitchThumb>
    </Switch>
  </label>
  <p class="text-sm text-muted">{saving ? "Saving..." : "Saved"}</p>
</div>
