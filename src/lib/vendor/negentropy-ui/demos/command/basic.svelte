<script lang="ts">
  import {
    Command,
    CommandInput,
    CommandList,
    CommandGroup,
    CommandGroupLabel,
    CommandItem,
    CommandEmpty,
  } from "@fractaldesign/negentropy-ui/command"
  import { Search } from "@lucide/svelte"

  let ran = $state("")
</script>

<div class="w-full max-w-md space-y-3">
  <Command onAction={(value) => (ran = value)}>
    <div class="flex items-center gap-2 border-b border-line px-3 text-muted">
      <Search class="size-4 shrink-0" aria-hidden="true" />
      <CommandInput aria-label="Search commands" class="border-b-0 px-0" />
    </div>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandList>
      <CommandGroup>
        <CommandGroupLabel>Suggestions</CommandGroupLabel>
        <CommandItem value="calendar">Calendar</CommandItem>
        <CommandItem value="profile">Profile</CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
  <p class="text-sm text-muted">Ran: {ran || "nothing yet"}</p>
</div>
