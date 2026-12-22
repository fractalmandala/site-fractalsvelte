<script lang="ts">
  import { Resizable, ResizablePanel, ResizableHandle } from "@fractaldesign/negentropy-ui/resizable"
</script>

<div class="w-full max-w-md">
  <Resizable>
    <ResizablePanel defaultSize="200px" minSize="160px" maxSize="320px">
      <h3 class="text-sm font-medium text-fg">Docs</h3>
      <ul class="mt-1 space-y-1 text-sm text-muted">
        <li>Getting Started</li>
        <li>Components</li>
        <li>Guides</li>
      </ul>
    </ResizablePanel>
    <ResizableHandle aria-label="Resize navigation">
      <div></div>
    </ResizableHandle>
    <ResizablePanel minSize={30}>
      <h3 class="text-sm font-medium text-fg">Getting Started</h3>
      <span class="text-xs text-muted">Install the packages</span>
    </ResizablePanel>
  </Resizable>
</div>
