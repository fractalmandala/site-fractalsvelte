<script lang="ts">
  import { Resizable, ResizablePanel, ResizableHandle } from "@fractaldesign/negentropy-ui/resizable"
</script>

<div class="w-full max-w-md">
  <Resizable autoSaveId="negentropy-docs-outline">
    <ResizablePanel id="outline" defaultSize={30} minSize={20}>
      <h3 class="text-sm font-medium text-fg">Outline</h3>
      <ul class="mt-1 space-y-1 text-sm text-muted">
        <li>Introduction</li>
        <li>Installation</li>
        <li>Usage</li>
      </ul>
    </ResizablePanel>
    <ResizableHandle aria-label="Resize outline">
      <div></div>
    </ResizableHandle>
    <ResizablePanel id="content" minSize={30}>
      <h3 class="text-sm font-medium text-fg">Introduction</h3>
      <span class="text-xs text-muted">Reload the page: the split is restored</span>
    </ResizablePanel>
  </Resizable>
</div>
