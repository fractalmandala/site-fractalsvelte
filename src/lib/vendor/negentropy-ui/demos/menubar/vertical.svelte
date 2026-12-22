<script lang="ts">
  import { Menubar } from "@fractaldesign/negentropy-ui/menubar"
  import { Menu, MenuTrigger, MenuContent, MenuItem } from "@fractaldesign/negentropy-ui/menu"

  let chosen = $state("none")
</script>

<div class="flex min-h-56 w-full flex-col items-start gap-3">
  <Menubar orientation="vertical" aria-label="Mailboxes">
    {#each ["Inbox", "Drafts", "Archive"] as label (label)}
      <Menu onAction={(value) => (chosen = value)}>
        <MenuTrigger>{label}</MenuTrigger>
        <MenuContent side="right">
          <MenuItem value={"open-" + label}>Open {label}</MenuItem>
          <MenuItem value={"read-" + label}>Mark all as read</MenuItem>
        </MenuContent>
      </Menu>
    {/each}
  </Menubar>
  <p class="text-sm text-muted">Chose {chosen}</p>
</div>
