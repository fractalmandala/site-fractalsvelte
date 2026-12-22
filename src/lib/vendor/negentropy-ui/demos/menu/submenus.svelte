<script lang="ts">
  import { ChevronRight } from "@lucide/svelte"
  import {
    Menu,
    MenuTrigger,
    MenuContent,
    MenuItem,
    MenuSeparator,
    MenuSub,
    MenuSubTrigger,
    MenuSubContent,
  } from "@fractaldesign/negentropy-ui/menu"

  let action = $state("none")
</script>

<div class="flex min-h-56 w-full flex-col items-start gap-3">
  <Menu onAction={(value) => (action = value)}>
    <MenuTrigger>Edit</MenuTrigger>
    <MenuContent>
      <MenuItem value="undo" shortcut="mod+z">Undo</MenuItem>
      <MenuItem value="redo" shortcut="mod+shift+z">Redo</MenuItem>
      <MenuSeparator />
      <MenuSub>
        <MenuSubTrigger>Find <ChevronRight aria-hidden="true" /></MenuSubTrigger>
        <MenuSubContent>
          <MenuItem value="find" shortcut="mod+f">Find…</MenuItem>
          <MenuItem value="find-next" shortcut="mod+g">Find next</MenuItem>
          <MenuItem value="find-previous" shortcut="mod+shift+g">Find previous</MenuItem>
        </MenuSubContent>
      </MenuSub>
      <MenuSub>
        <MenuSubTrigger>Transform <ChevronRight aria-hidden="true" /></MenuSubTrigger>
        <MenuSubContent>
          <MenuItem value="uppercase">Uppercase</MenuItem>
          <MenuItem value="lowercase">Lowercase</MenuItem>
        </MenuSubContent>
      </MenuSub>
    </MenuContent>
  </Menu>
  <p class="text-sm text-muted">Last action: {action}</p>
</div>
