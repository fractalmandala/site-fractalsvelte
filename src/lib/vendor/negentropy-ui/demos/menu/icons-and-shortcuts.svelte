<script lang="ts">
  import {
    Menu,
    MenuTrigger,
    MenuContent,
    MenuItem,
    MenuItemIcon,
    MenuSeparator,
  } from "@fractaldesign/negentropy-ui/menu"
  import { Copy, Download, Link, Mail, Share } from "@lucide/svelte"

  let action = $state("none")
</script>

<div class="flex min-h-52 w-full flex-col items-start gap-3">
  <Menu onAction={(value) => (action = value)}>
    <MenuTrigger tone="ghost"><Share aria-hidden="true" /> Share</MenuTrigger>
    <MenuContent>
      <MenuItem value="copy-link" shortcut="mod+c">
        <MenuItemIcon><Link aria-hidden="true" /></MenuItemIcon>
        Copy link
      </MenuItem>
      <MenuItem value="email">
        <MenuItemIcon><Mail aria-hidden="true" /></MenuItemIcon>
        Email
      </MenuItem>
      <MenuItem value="copy">
        <MenuItemIcon><Copy aria-hidden="true" /></MenuItemIcon>
        Copy
      </MenuItem>
      <MenuSeparator />
      <MenuItem value="download" shortcut="mod+s">
        <MenuItemIcon><Download aria-hidden="true" /></MenuItemIcon>
        Download
      </MenuItem>
    </MenuContent>
  </Menu>
  <p class="text-sm text-muted">Last action: {action}</p>
</div>
