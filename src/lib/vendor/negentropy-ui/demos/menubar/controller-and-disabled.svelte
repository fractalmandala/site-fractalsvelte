<script lang="ts">
  import { Menubar, createMenubarController } from "@fractaldesign/negentropy-ui/menubar"
  import { Menu, MenuTrigger, MenuContent, MenuItem } from "@fractaldesign/negentropy-ui/menu"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const bar = createMenubarController()
</script>

<div class="flex min-h-52 w-full flex-col items-start gap-3">
  <div class="flex flex-wrap items-center gap-2">
    <Button tone="outline" onclick={() => bar.focus()}>Focus the bar</Button>
    <Button tone="ghost" onclick={() => bar.close()}>Close its menu</Button>
  </div>
  <Menubar controller={bar} aria-label="Document">
    <Menu>
      <MenuTrigger>File</MenuTrigger>
      <MenuContent>
        <MenuItem value="new">New</MenuItem>
        <MenuItem value="save">Save</MenuItem>
      </MenuContent>
    </Menu>
    <Menu>
      <MenuTrigger disabled>Share</MenuTrigger>
      <MenuContent>
        <MenuItem value="email">Email link</MenuItem>
      </MenuContent>
    </Menu>
    <Menu>
      <MenuTrigger>Help</MenuTrigger>
      <MenuContent>
        <MenuItem value="docs">Documentation</MenuItem>
      </MenuContent>
    </Menu>
  </Menubar>
</div>
