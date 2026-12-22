<script lang="ts">
  import { Menubar } from "@fractaldesign/negentropy-ui/menubar"
  import { Menu, MenuTrigger, MenuContent, MenuItem } from "@fractaldesign/negentropy-ui/menu"
</script>

<div class="flex min-h-48 w-full flex-col items-start gap-3">
  <Menubar loop={false} aria-label="Stops at the ends">
    {#each ["One", "Two", "Three"] as label (label)}
      <Menu>
        <MenuTrigger>{label}</MenuTrigger>
        <MenuContent>
          <MenuItem value={label + "-a"}>{label} action A</MenuItem>
          <MenuItem value={label + "-b"}>{label} action B</MenuItem>
        </MenuContent>
      </Menu>
    {/each}
  </Menubar>
  <p class="text-sm text-muted">Arrow past Three and focus stays there.</p>
</div>
