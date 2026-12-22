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
  import { Check, LoaderCircle, X } from "@lucide/svelte"

  const toaster = createToaster()
  let uploadId = $state<string | null>(null)

  onDestroy(() => toaster.dismiss())
</script>

<div class="w-full max-w-sm space-y-3">
  <div class="flex flex-wrap gap-2">
    <Button
      size="sm"
      onclick={() => {
        uploadId = toaster.loading("Uploading…", {
          id: uploadId ?? undefined,
          description: "0 of 3 files",
        })
      }}
    >
      Start upload
    </Button>
    <Button
      size="sm"
      tone="outline"
      onclick={() =>
        uploadId &&
        toaster.update(uploadId, {
          type: "success",
          title: "Uploaded",
          description: "3 of 3 files",
        })}
    >
      Finish
    </Button>
    <Button size="sm" tone="ghost" onclick={() => toaster.dismiss()}>Dismiss all</Button>
  </div>
  <ToastRegion {toaster} aria-label="Upload notifications">
    {#snippet children(t)}
      <Toast>
        {#if t.type === "loading"}
          <LoaderCircle class="size-4 shrink-0 animate-spin text-muted" aria-hidden="true" />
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
