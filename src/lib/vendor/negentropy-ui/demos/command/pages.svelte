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
    CommandEmpty,
    CommandPage,
  } from "@fractaldesign/negentropy-ui/command"
  import { Palette, User, Sun, Moon, Monitor } from "@lucide/svelte"

  let ran = $state("")
  let pages = $state<string[]>([])
</script>

<div class="w-full max-w-md space-y-3">
  <Command bind:pages onAction={(value) => (ran = value)}>
    <CommandInput aria-label="Search commands" />
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandList>
      <CommandPage>
        <CommandGroup>
          <CommandGroupLabel>Preferences</CommandGroupLabel>
          <CommandItem value="theme" page="theme">
            <CommandItemIcon><Palette /></CommandItemIcon>
            <CommandItemText>Theme</CommandItemText>
          </CommandItem>
          <CommandItem value="profile">
            <CommandItemIcon><User /></CommandItemIcon>
            <CommandItemText>Profile</CommandItemText>
          </CommandItem>
        </CommandGroup>
      </CommandPage>
      <CommandPage value="theme">
        <CommandGroup>
          <CommandGroupLabel>Theme</CommandGroupLabel>
          <CommandItem value="light">
            <CommandItemIcon><Sun /></CommandItemIcon>
            <CommandItemText>Light</CommandItemText>
          </CommandItem>
          <CommandItem value="dark">
            <CommandItemIcon><Moon /></CommandItemIcon>
            <CommandItemText>Dark</CommandItemText>
          </CommandItem>
          <CommandItem value="system">
            <CommandItemIcon><Monitor /></CommandItemIcon>
            <CommandItemText>System</CommandItemText>
          </CommandItem>
        </CommandGroup>
      </CommandPage>
    </CommandList>
  </Command>
  <p class="text-sm text-muted">
    Page: {pages.at(-1) ?? "root"} · Ran: {ran || "nothing yet"}
  </p>
</div>
