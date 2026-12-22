<script lang="ts">
  import {
    Command,
    CommandInput,
    CommandList,
    CommandGroup,
    CommandGroupLabel,
    CommandItem,
    CommandItemIcon,
    CommandItemText,
    CommandShortcut,
  } from "@fractaldesign/negentropy-ui/command"
  import { Printer, FileText, Settings } from "@lucide/svelte"

  let ran = $state("")
</script>

<div class="w-full max-w-md space-y-3">
  <Command onAction={(value) => (ran = value)}>
    <CommandInput aria-label="Search commands" />
    <CommandList>
      <CommandGroup>
        <CommandGroupLabel>Actions</CommandGroupLabel>
        <CommandItem value="print" shortcut="mod+p">
          <CommandItemIcon><Printer /></CommandItemIcon>
          <CommandItemText>Print</CommandItemText>
          <CommandShortcut />
        </CommandItem>
        <CommandItem value="new-file" shortcut="mod+n">
          <CommandItemIcon><FileText /></CommandItemIcon>
          <CommandItemText>New file</CommandItemText>
          <CommandShortcut />
        </CommandItem>
        <CommandItem value="settings" shortcut="mod+,">
          <CommandItemIcon><Settings /></CommandItemIcon>
          <CommandItemText>Settings</CommandItemText>
          <CommandShortcut />
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
  <p class="text-sm text-muted">Ran: {ran || "nothing yet"}</p>
</div>
