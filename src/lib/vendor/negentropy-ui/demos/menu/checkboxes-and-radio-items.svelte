<script lang="ts">
  import { Check } from "@lucide/svelte"
  import {
    Menu,
    MenuTrigger,
    MenuContent,
    MenuCheckboxItem,
    MenuItemIndicator,
    MenuRadioGroup,
    MenuRadioItem,
    MenuGroupLabel,
    MenuSeparator,
  } from "@fractaldesign/negentropy-ui/menu"

  let statusBar = $state(true)
  let position = $state<string | null>("bottom")
</script>

<div class="flex min-h-64 w-full flex-col items-start gap-3">
  <Menu>
    <MenuTrigger>View</MenuTrigger>
    <MenuContent>
      <MenuCheckboxItem value="status-bar" bind:checked={statusBar}>
        <MenuItemIndicator keepMounted><Check aria-hidden="true" /></MenuItemIndicator>
        Status bar
      </MenuCheckboxItem>
      <MenuCheckboxItem value="minimap" defaultChecked>
        <MenuItemIndicator keepMounted><Check aria-hidden="true" /></MenuItemIndicator>
        Minimap
      </MenuCheckboxItem>
      <MenuSeparator />
      <MenuRadioGroup name="position" bind:value={position}>
        <MenuGroupLabel>Panel position</MenuGroupLabel>
        {#each ["top", "bottom", "right"] as option (option)}
          <MenuRadioItem value={option}>
            <MenuItemIndicator />
            {option}
          </MenuRadioItem>
        {/each}
      </MenuRadioGroup>
    </MenuContent>
  </Menu>
  <p class="text-sm text-muted">Status bar {statusBar ? "on" : "off"} · panel {position}</p>
</div>
