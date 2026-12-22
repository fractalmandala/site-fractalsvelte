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
  import { Check, Info, TriangleAlert, CircleAlert, LoaderCircle, X } from "@lucide/svelte"

  const toaster = createToaster()

  onDestroy(() => toaster.dismiss())
</script>

<div class="w-full max-w-sm space-y-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" onclick={() => toaster.success("Deployed", { description: "Build 421 is live." })}>Success</Button>
    <Button size="sm" tone="danger" onclick={() => toaster.error("Deploy failed", { description: "The build timed out." })}>Error</Button>
    <Button size="sm" tone="outline" onclick={() => toaster.info("New version", { description: "2.4 is available." })}>Info</Button>
    <Button size="sm" tone="outline" onclick={() => toaster.warning("Quota nearly full", { description: "92% of storage used." })}>Warning</Button>
    <Button size="sm" tone="ghost" onclick={() => toaster.loading("Working…")}>Loading</Button>
  </div>
  <ToastRegion {toaster} aria-label="Typed notifications">
    {#snippet children(t)}
      <Toast>
        {#if t.type === "success"}
          <Check class="size-4 shrink-0 text-success" aria-hidden="true" />
        {:else if t.type === "error"}
          <CircleAlert class="size-4 shrink-0 text-danger" aria-hidden="true" />
        {:else if t.type === "warning"}
          <TriangleAlert class="size-4 shrink-0 text-warning" aria-hidden="true" />
        {:else if t.type === "loading"}
          <LoaderCircle class="size-4 shrink-0 animate-spin text-muted" aria-hidden="true" />
        {:else}
          <Info class="size-4 shrink-0 text-accent" aria-hidden="true" />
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
