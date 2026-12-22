<script lang="ts">
  import { Resizable, ResizablePanel, ResizableHandle } from "@fractaldesign/negentropy-ui/resizable"
</script>

<div class="w-full max-w-md">
  <Resizable orientation="vertical">
    <ResizablePanel defaultSize={45} minSize={25}>
      <h3 class="text-sm font-medium text-fg">Inbox</h3>
      <span class="text-xs text-muted">3 unread messages</span>
    </ResizablePanel>
    <ResizableHandle aria-label="Resize inbox">
      <div></div>
    </ResizableHandle>
    <ResizablePanel defaultSize={55} minSize={25}>
      <h3 class="text-sm font-medium text-fg">Quarterly report</h3>
      <span class="text-xs text-muted">From Hollis Grant</span>
    </ResizablePanel>
  </Resizable>
</div>
