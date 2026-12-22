<script lang="ts">
  import { Bold, Italic, Link } from "@lucide/svelte"
  import {
    createToolbarController,
    Toolbar,
    ToolbarButton,
  } from "@fractaldesign/negentropy-ui/toolbar"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const editor = createToolbarController()

  let note = $state("")
  let log = $state("Nothing pressed yet")
</script>

<div class="flex w-full max-w-sm flex-col items-stretch gap-3">
  <div class="flex justify-center">
    <Button size="sm" tone="outline" onclick={() => editor.focus()}>Focus toolbar</Button>
  </div>
  <textarea
    class="w-full rounded-md border border-line bg-bg px-3 py-2 text-sm text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    aria-label="Note"
    bind:value={note}
    rows="3"
  ></textarea>
  <div class="flex justify-center">
    <Toolbar aria-label="Note formatting" controller={editor}>
      <ToolbarButton aria-label="Bold" onclick={() => (log = "Bold")}><Bold aria-hidden="true" /></ToolbarButton>
      <ToolbarButton aria-label="Italic" onclick={() => (log = "Italic")}><Italic aria-hidden="true" /></ToolbarButton>
      <ToolbarButton aria-label="Insert link" onclick={() => (log = "Insert link")}><Link aria-hidden="true" /></ToolbarButton>
    </Toolbar>
  </div>
  <p class="text-center font-mono text-xs text-muted">{note ? "note: " + note.length + " characters" : "type a note, then focus the toolbar"}</p>
</div>
