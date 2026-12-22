<script lang="ts">
  import { Scissors, Copy, Clipboard, Undo2, Redo2 } from "@lucide/svelte"
  import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@fractaldesign/negentropy-ui/toolbar"

  let log = $state("Nothing pressed yet")
</script>

<div class="flex flex-col items-center gap-3">
  <Toolbar aria-label="Clipboard">
    <ToolbarGroup aria-label="Clipboard">
      <ToolbarButton aria-label="Cut" onclick={() => (log = "Cut")}>
        <Scissors aria-hidden="true" />
      </ToolbarButton>
      <ToolbarButton aria-label="Copy" onclick={() => (log = "Copy")}>
        <Copy aria-hidden="true" />
      </ToolbarButton>
      <ToolbarButton aria-label="Paste" onclick={() => (log = "Paste")}>
        <Clipboard aria-hidden="true" />
      </ToolbarButton>
    </ToolbarGroup>
    <ToolbarSeparator />
    <ToolbarGroup aria-label="History" disabled>
      <ToolbarButton aria-label="Undo"><Undo2 aria-hidden="true" /></ToolbarButton>
      <ToolbarButton aria-label="Redo"><Redo2 aria-hidden="true" /></ToolbarButton>
    </ToolbarGroup>
  </Toolbar>
  <p class="font-mono text-xs text-muted">{log}</p>
</div>
