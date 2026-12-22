<script lang="ts">
  import { Resizable, ResizablePanel, ResizableHandle } from "@fractaldesign/negentropy-ui/resizable"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let locked = $state(false)
</script>

<div class="w-full max-w-md space-y-3">
  <Button size="sm" tone="outline" aria-pressed={locked} onclick={() => (locked = !locked)}>
    {locked ? "Unlock layout" : "Lock layout"}
  </Button>
  <Resizable disabled={locked}>
    <ResizablePanel minSize={15}>
      <h3 class="text-sm font-medium text-fg">Pinned</h3>
      <span class="text-xs text-muted">2 notes</span>
    </ResizablePanel>
    <ResizableHandle disabled aria-label="Resize pinned" />
    <ResizablePanel minSize={15}>
      <h3 class="text-sm font-medium text-fg">Inbox</h3>
      <span class="text-xs text-muted">3 unread</span>
    </ResizablePanel>
    <ResizableHandle aria-label="Resize inbox" />
    <ResizablePanel minSize={15}>
      <h3 class="text-sm font-medium text-fg">Message</h3>
      <span class="text-xs text-muted">From Kofi Mensah</span>
    </ResizablePanel>
  </Resizable>
</div>
