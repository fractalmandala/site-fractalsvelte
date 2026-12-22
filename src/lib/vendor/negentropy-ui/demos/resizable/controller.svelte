<script lang="ts">
  import {
    Resizable,
    ResizablePanel,
    ResizableHandle,
    createResizableController,
  } from "@fractaldesign/negentropy-ui/resizable"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const editor = createResizableController()
  let readout = $state("Press Read to inspect the layout")

  function read() {
    const sizes = editor.getLayout().map(Math.round).join(" / ")
    readout = editor.isCollapsed("sidebar") ? `${sizes} (collapsed)` : sizes
  }
</script>

<div class="w-full max-w-md space-y-3">
  <div class="flex flex-wrap items-center gap-2">
    <Button size="sm" tone="outline" onclick={() => editor.collapse("sidebar")}>Collapse</Button>
    <Button size="sm" tone="outline" onclick={() => editor.expand("sidebar")}>Expand</Button>
    <Button size="sm" tone="outline" onclick={() => editor.resize("sidebar", "240px")}>240px</Button>
    <Button size="sm" tone="ghost" onclick={read}>Read</Button>
  </div>
  <p class="font-mono text-xs text-muted">{readout}</p>
  <Resizable controller={editor}>
    <ResizablePanel id="sidebar" defaultSize={30} minSize={20} collapsible>
      <h3 class="text-sm font-medium text-fg">Files</h3>
      <span class="text-xs text-muted">3 items</span>
    </ResizablePanel>
    <ResizableHandle aria-label="Resize files" />
    <ResizablePanel minSize={30}>
      <h3 class="text-sm font-medium text-fg">page.svelte</h3>
      <span class="text-xs text-muted">Saved just now</span>
    </ResizablePanel>
  </Resizable>
</div>
