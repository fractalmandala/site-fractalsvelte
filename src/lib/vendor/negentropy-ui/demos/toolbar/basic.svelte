<script lang="ts">
  import { Bold, Italic, Underline, Link } from "@lucide/svelte"
  import { Toolbar, ToolbarButton, ToolbarSeparator } from "@fractaldesign/negentropy-ui/toolbar"

  const formats = [
    { label: "Bold", icon: Bold },
    { label: "Italic", icon: Italic },
    { label: "Underline", icon: Underline },
  ]

  let pressed = $state<Record<string, boolean>>({})
  let log = $state("Nothing pressed yet")

  function toggleFormat(label: string) {
    pressed[label] = !pressed[label]
    log = label + (pressed[label] ? " on" : " off")
  }
</script>

<div class="flex flex-col items-center gap-3">
  <Toolbar aria-label="Formatting">
    {#each formats as { label, icon: Icon } (label)}
      <ToolbarButton
        aria-label={label}
        aria-pressed={!!pressed[label]}
        data-pressed={pressed[label] ? "" : undefined}
        onclick={() => toggleFormat(label)}
      >
        <Icon aria-hidden="true" />
      </ToolbarButton>
    {/each}
    <ToolbarSeparator />
    <ToolbarButton aria-label="Insert link" onclick={() => (log = "Insert link")}>
      <Link aria-hidden="true" />
    </ToolbarButton>
  </Toolbar>
  <p class="font-mono text-xs text-muted">{log}</p>
</div>
