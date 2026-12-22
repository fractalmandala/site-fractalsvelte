<script lang="ts">
  import {
    Toolbar,
    ToolbarButton,
    ToolbarLink,
    ToolbarSeparator,
  } from "@fractaldesign/negentropy-ui/toolbar"

  let log = $state("Nothing pressed yet")
</script>

<Toolbar aria-label="Jump to">
  <ToolbarLink href="#api">API reference</ToolbarLink>
  <ToolbarLink href="#accessibility">Accessibility</ToolbarLink>
  <ToolbarSeparator />
  <ToolbarButton onclick={() => (log = "Shared")}>Share</ToolbarButton>
</Toolbar>
