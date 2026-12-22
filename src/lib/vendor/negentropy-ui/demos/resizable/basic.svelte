<script lang="ts">
  import { Resizable, ResizablePanel, ResizableHandle } from "@fractaldesign/negentropy-ui/resizable"
</script>

<div class="w-full max-w-md">
  <Resizable>
    <ResizablePanel defaultSize={35} minSize={20}>
      <h3 class="text-sm font-medium text-fg">Files</h3>
      <ul class="mt-1 space-y-1 text-sm text-muted">
        <li>page.svelte</li>
        <li>layout.svelte</li>
        <li>app.css</li>
      </ul>
    </ResizablePanel>
    <ResizableHandle aria-label="Resize files" />
    <ResizablePanel defaultSize={65} minSize={40}>
      <Resizable orientation="vertical">
        <ResizablePanel defaultSize={60} minSize={30}>
          <h3 class="text-sm font-medium text-fg">page.svelte</h3>
          <span class="text-xs text-muted">Saved just now</span>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize editor" />
        <ResizablePanel defaultSize={40} minSize={30}>
          <h3 class="text-sm font-medium text-fg">Terminal</h3>
          <span class="text-xs text-muted">Ready on port 5173</span>
        </ResizablePanel>
      </Resizable>
    </ResizablePanel>
  </Resizable>
</div>
