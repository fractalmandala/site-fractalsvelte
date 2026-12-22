<script lang="ts">
  import { MousePointer2, Pencil, Square, Type, Trash2 } from "@lucide/svelte"
  import { Toolbar, ToolbarButton, ToolbarSeparator } from "@fractaldesign/negentropy-ui/toolbar"

  const tools = [
    { value: "select", label: "Select", icon: MousePointer2 },
    { value: "draw", label: "Draw", icon: Pencil },
    { value: "shape", label: "Shape", icon: Square },
    { value: "text", label: "Text", icon: Type },
  ]

  let tool = $state("select")
</script>

<div class="flex items-start gap-4">
  <Toolbar aria-label="Canvas tools" orientation="vertical">
    {#each tools as { value, label, icon: Icon } (value)}
      <ToolbarButton
        aria-label={label}
        aria-pressed={tool === value}
        data-pressed={tool === value ? "" : undefined}
        onclick={() => (tool = value)}
      >
        <Icon aria-hidden="true" />
      </ToolbarButton>
    {/each}
    <ToolbarSeparator />
    <ToolbarButton aria-label="Delete" onclick={() => (tool = "select")}>
      <Trash2 aria-hidden="true" />
    </ToolbarButton>
  </Toolbar>
  <p class="font-mono text-xs text-muted">tool: {tool}</p>
</div>
