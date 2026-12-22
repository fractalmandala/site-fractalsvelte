<script lang="ts">
  import {
    Menu,
    MenuTrigger,
    MenuContent,
    MenuItem,
    MenuSeparator,
  } from "@fractaldesign/negentropy-ui/menu"

  let action = $state("none")
</script>

<div class="flex min-h-52 w-full flex-col items-start gap-3">
  <Menu onAction={(value) => (action = value)}>
    <MenuTrigger>Actions</MenuTrigger>
    <MenuContent>
      <MenuItem value="rename">Rename</MenuItem>
      <MenuItem value="duplicate">Duplicate</MenuItem>
      <MenuSeparator />
      <MenuItem value="delete" destructive>Delete</MenuItem>
    </MenuContent>
  </Menu>
  <p class="text-sm text-muted">Last action: {action}</p>
</div>
