<script lang="ts">
  import {
    Menu,
    MenuContextTrigger,
    MenuContent,
    MenuItem,
    MenuSeparator,
  } from "@fractaldesign/negentropy-ui/menu"

  let action = $state("none")
</script>

<div class="flex min-h-52 w-full flex-col items-start gap-3">
  <Menu onAction={(value) => (action = value)}>
    <MenuContextTrigger tabindex={0}>Right-click or long-press here</MenuContextTrigger>
    <MenuContent>
      <MenuItem value="back">Back</MenuItem>
      <MenuItem value="forward" disabled>Forward</MenuItem>
      <MenuItem value="reload">Reload</MenuItem>
      <MenuSeparator />
      <MenuItem value="save">Save page as…</MenuItem>
    </MenuContent>
  </Menu>
  <p class="text-sm text-muted">Last action: {action}</p>
</div>
