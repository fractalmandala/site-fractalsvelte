<script lang="ts">
  import { Resizable, ResizablePanel, ResizableHandle } from "@fractaldesign/negentropy-ui/resizable"
  import { Folder, Search, Settings } from "@lucide/svelte"
</script>

<div class="w-full max-w-md">
  <Resizable>
    <ResizablePanel
      class="group/panel gap-2 p-3"
      defaultSize={30}
      minSize={25}
      collapsible
      collapsedSize="48px"
    >
      <ul class="space-y-1">
        <li class="flex h-9 items-center gap-2 text-sm text-fg [&>svg]:size-4 [&>svg]:shrink-0">
          <Folder aria-hidden="true" />
          <span class="truncate group-data-[collapsed]/panel:hidden">Files</span>
        </li>
        <li class="flex h-9 items-center gap-2 text-sm text-fg [&>svg]:size-4 [&>svg]:shrink-0">
          <Search aria-hidden="true" />
          <span class="truncate group-data-[collapsed]/panel:hidden">Search</span>
        </li>
        <li class="flex h-9 items-center gap-2 text-sm text-fg [&>svg]:size-4 [&>svg]:shrink-0">
          <Settings aria-hidden="true" />
          <span class="truncate group-data-[collapsed]/panel:hidden">Settings</span>
        </li>
      </ul>
    </ResizablePanel>
    <ResizableHandle aria-label="Resize sidebar">
      <div></div>
    </ResizableHandle>
    <ResizablePanel minSize={40}>
      <h3 class="text-sm font-medium text-fg">README.md</h3>
      <span class="text-xs text-muted">Edited by Ines Moreau</span>
    </ResizablePanel>
  </Resizable>
</div>
