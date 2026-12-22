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

  let side = $state<"top" | "bottom">("bottom")
  let align = $state<"start" | "center" | "end">("end")
  let expanded = $state(false)

  function addThree() {
    toaster.info("First", { description: "Newest sits in front." })
    toaster.info("Second", { description: "Hover the stack to expand it." })
    toaster.info("Third", { description: "Older ones wait for room." })
  }

  onDestroy(() => toaster.dismiss())
</script>

<div class="w-full max-w-sm space-y-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => (side = side === "bottom" ? "top" : "bottom")}>
      Side: {side}
    </Button>
    <Button size="sm" tone="outline" onclick={() => (align = align === "end" ? "start" : align === "start" ? "center" : "end")}>
      Align: {align}
    </Button>
    <Button size="sm" tone="outline" onclick={() => (expanded = !expanded)}>
      Expanded: {expanded}
    </Button>
    <Button size="sm" onclick={addThree}>Add three</Button>
  </div>
  <ToastRegion {toaster} {side} {align} {expanded} maxVisible={3} aria-label="Stacked notifications">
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
