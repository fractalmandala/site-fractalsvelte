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
  import { Check, CircleAlert, LoaderCircle, X } from "@lucide/svelte"

  const toaster = createToaster()

  function save() {
    return new Promise<number>((resolve) => setTimeout(() => resolve(3), 1600))
  }

  function fail() {
    return new Promise<number>((_, reject) => setTimeout(() => reject(new Error("offline")), 1600))
  }

  onDestroy(() => toaster.dismiss())
</script>

<div class="w-full max-w-sm space-y-3">
  <div class="flex flex-wrap gap-2">
    <Button
      onclick={() =>
        toaster.promise(save(), {
          loading: "Saving…",
          success: (value) => `Saved ${value} files`,
          error: "Could not save. Try again.",
        })}
    >
      Save
    </Button>
    <Button
      tone="outline"
      onclick={() =>
        toaster.promise(fail(), {
          loading: "Retrying…",
          success: "Saved",
          error: "Still offline. Nothing was saved.",
        })}
    >
      Fail
    </Button>
  </div>
  <ToastRegion {toaster} aria-label="Promise notifications">
    {#snippet children(t)}
      <Toast>
        {#if t.type === "loading"}
          <LoaderCircle class="size-4 shrink-0 animate-spin text-muted" aria-hidden="true" />
        {:else if t.type === "error"}
          <CircleAlert class="size-4 shrink-0 text-danger" aria-hidden="true" />
        {:else}
          <Check class="size-4 shrink-0 text-success" aria-hidden="true" />
        {/if}
        <div class="flex min-w-0 flex-1 flex-col gap-0.5">
          <ToastTitle />
          <ToastDescription />
        </div>
        <ToastClose aria-label="Dismiss notification"><X /></ToastClose>
      </Toast>
    {/snippet}
  </ToastRegion>
</div>
