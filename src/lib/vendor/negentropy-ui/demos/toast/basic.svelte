<script lang="ts">
  import { onDestroy } from "svelte"
  import {
    ToastRegion,
    Toast,
    ToastTitle,
    ToastDescription,
    ToastClose,
    createToaster,
  } from "@fractaldesign/negentropy-ui/toast"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { X } from "@lucide/svelte"

  const toaster = createToaster()

  onDestroy(() => toaster.dismiss())
</script>

<div class="w-full max-w-sm space-y-3">
  <Button onclick={() => toaster("Saved", { description: "Your changes are live." })}>
    Show toast
  </Button>
  <ToastRegion {toaster} aria-label="Basic notifications">
    {#snippet children(t)}
      <Toast>
        <div class="flex min-w-0 flex-1 flex-col gap-0.5">
          <ToastTitle />
          <ToastDescription />
        </div>
        <ToastClose aria-label="Dismiss notification"><X /></ToastClose>
      </Toast>
    {/snippet}
  </ToastRegion>
</div>
