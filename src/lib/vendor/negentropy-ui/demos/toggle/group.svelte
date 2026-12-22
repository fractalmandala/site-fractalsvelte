<script lang="ts">
  import { Bold, Italic, Underline } from "@lucide/svelte"
  import { Toggle, ToggleGroup, ToggleIcon, createToggleGroupController } from "@fractaldesign/negentropy-ui/toggle"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let formats = $state(["bold"])
  const editor = createToggleGroupController()
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <ToggleGroup multiple aria-label="Text formatting" bind:value={formats} controller={editor}>
    <Toggle value="bold" tone="ghost" size="icon" aria-label="Bold">
      <ToggleIcon><Bold /></ToggleIcon>
    </Toggle>
    <Toggle value="italic" tone="ghost" size="icon" aria-label="Italic">
      <ToggleIcon><Italic /></ToggleIcon>
    </Toggle>
    <Toggle value="underline" tone="ghost" size="icon" aria-label="Underline">
      <ToggleIcon><Underline /></ToggleIcon>
    </Toggle>
  </ToggleGroup>
  <div class="flex flex-wrap items-center gap-3">
    <Button size="sm" tone="outline" onclick={() => editor.setValue([])}>Clear formatting</Button>
    <span class="text-sm text-muted">{formats.join(", ") || "none"}</span>
  </div>
</div>
