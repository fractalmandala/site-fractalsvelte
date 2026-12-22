<script lang="ts">
  import { Menu, MenuTrigger, MenuContent, MenuItem } from "@fractaldesign/negentropy-ui/menu"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let open = $state(false)
</script>

<div class="flex min-h-48 w-full flex-col items-start gap-3">
  <div class="flex flex-wrap items-center gap-3">
    <Button tone="outline" onclick={() => (open = true)}>Open from outside</Button>
    <Menu bind:open={open}>
      <MenuTrigger>Actions</MenuTrigger>
      <MenuContent>
        <MenuItem value="rename">Rename</MenuItem>
        <MenuItem value="duplicate">Duplicate</MenuItem>
      </MenuContent>
    </Menu>
  </div>
  <p class="text-sm text-muted">Open: {open}</p>
</div>
