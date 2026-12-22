<script lang="ts">
  import { Resizable, ResizablePanel, ResizableHandle } from "@fractaldesign/negentropy-ui/resizable"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let layout = $state([30, 70])
  let reason = $state("idle")
  const format = (sizes: number[]) => sizes.map(Math.round).join(" / ")
</script>

<div class="w-full max-w-md space-y-3">
  <div class="flex flex-wrap items-center gap-2">
    <Button size="sm" tone="outline" onclick={() => (layout = [50, 50])}>Split evenly</Button>
    <Button size="sm" tone="outline" onclick={() => (layout = [30, 70])}>Reset</Button>
    <span class="font-mono text-xs text-muted">{format(layout)} — {reason}</span>
  </div>
  <Resizable
    bind:layout
    onLayoutChange={(next, details) => (reason = details.reason)}
  >
    <ResizablePanel minSize={20}>
      <h3 class="text-sm font-medium text-fg">Files</h3>
      <span class="text-xs text-muted">3 items</span>
    </ResizablePanel>
    <ResizableHandle aria-label="Resize files" />
    <ResizablePanel minSize={20}>
      <h3 class="text-sm font-medium text-fg">page.svelte</h3>
      <span class="text-xs text-muted">Saved just now</span>
    </ResizablePanel>
  </Resizable>
</div>
