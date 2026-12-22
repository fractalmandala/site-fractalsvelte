<script lang="ts">
  import { onDestroy } from "svelte"
  import {
    ToastRegion,
    Toast,
    ToastTitle,
    ToastDescription,
    ToastAction,
    ToastClose,
    createToaster,
  } from "@fractaldesign/negentropy-ui/toast"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { X, Undo2 } from "@lucide/svelte"

  const toaster = createToaster()
  let deleted = $state(0)

  onDestroy(() => toaster.dismiss())
</script>

<div class="w-full max-w-sm space-y-3">
  <Button
    tone="danger"
    onclick={() => {
      deleted++
      toaster("Project deleted", {
        description: `Acme moved to the trash (${deleted} so far).`,
        duration: 8000,
        action: {
          label: "Undo",
          onAction: async () => {
            await new Promise((resolve) => setTimeout(resolve, 1200))
            deleted--
            toaster.success("Project restored")
          },
        },
        cancel: { label: "Dismiss" },
      })
    }}
  >
    Delete project
  </Button>
  <ToastRegion {toaster} aria-label="Action notifications">
    {#snippet children(t)}
      <Toast>
        <Undo2 class="size-4 shrink-0 text-muted" aria-hidden="true" />
        <div class="flex min-w-0 flex-1 flex-col gap-0.5">
          <ToastTitle />
          <ToastDescription />
        </div>
        <ToastAction />
        <ToastClose aria-label="Dismiss notification"><X /></ToastClose>
      </Toast>
    {/snippet}
  </ToastRegion>
</div>
