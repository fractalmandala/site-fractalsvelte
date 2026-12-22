<script lang="ts">
  import { Toolbar, ToolbarButton, ToolbarLink, ToolbarSeparator } from "@fractaldesign/negentropy-ui/toolbar"

  let log = $state("Nothing pressed yet")
</script>

<div class="flex flex-col items-center gap-3">
  <Toolbar aria-label="Message">
    <ToolbarButton onclick={() => (log = "Reply")}>Reply</ToolbarButton>
    <ToolbarButton disabled>Archive</ToolbarButton>
    <ToolbarButton disabled focusableWhenDisabled={false}>Delete</ToolbarButton>
  </Toolbar>
  <Toolbar aria-label="Read only" disabled>
    <ToolbarButton>Bold</ToolbarButton>
    <ToolbarButton>Italic</ToolbarButton>
    <ToolbarSeparator />
    <ToolbarLink href="#api">API reference</ToolbarLink>
  </Toolbar>
</div>
