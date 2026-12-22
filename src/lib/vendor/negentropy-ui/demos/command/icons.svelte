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
    CommandSeparator,
    CommandEmpty,
  } from "@fractaldesign/negentropy-ui/command"
  import { Calendar, Calculator, User, CreditCard } from "@lucide/svelte"

  let ran = $state("")
</script>

<div class="w-full max-w-md space-y-3">
  <Command onAction={(value) => (ran = value)}>
    <CommandInput aria-label="Search commands" />
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandList>
      <CommandGroup>
        <CommandGroupLabel>Suggestions</CommandGroupLabel>
        <CommandItem value="calendar">
          <CommandItemIcon><Calendar /></CommandItemIcon>
          <CommandItemText>Calendar</CommandItemText>
        </CommandItem>
        <CommandItem value="calculator" disabled>
          <CommandItemIcon><Calculator /></CommandItemIcon>
          <CommandItemText>Calculator</CommandItemText>
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup>
        <CommandGroupLabel>Settings</CommandGroupLabel>
        <CommandItem value="profile" keywords={["account", "avatar"]}>
          <CommandItemIcon><User /></CommandItemIcon>
          <CommandItemText>Profile</CommandItemText>
        </CommandItem>
        <CommandItem value="billing">
          <CommandItemIcon><CreditCard /></CommandItemIcon>
          <CommandItemText>Billing</CommandItemText>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
  <p class="text-sm text-muted">Ran: {ran || "nothing yet"} — try typing "avatar".</p>
</div>
