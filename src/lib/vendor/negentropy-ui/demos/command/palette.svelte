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
  } from "@fractaldesign/negentropy-ui/command"
  import {
    Dialog,
    DialogTrigger,
    DialogBackdrop,
    DialogContent,
    DialogTitle,
  } from "@fractaldesign/negentropy-ui/dialog"
  import { Search, Calendar, User, Settings } from "@lucide/svelte"

  let ran = $state("")
  let open = $state(false)

  function run(value: string) {
    ran = value
    open = false
  }
</script>

<div class="w-full max-w-md space-y-3">
  <Dialog bind:open>
    <DialogTrigger shortcut="mod+k">Search commands</DialogTrigger>
    <DialogBackdrop />
    <DialogContent class="inset-[min(6rem,10dvh)_0_auto] m-0 mx-auto max-h-[80dvh] w-[min(28rem,calc(100%-2rem))] gap-0 overflow-hidden p-0">
      <DialogTitle class="sr-only">Command palette</DialogTitle>
      <Command variant="bare" onAction={run}>
        <div class="flex items-center gap-2 border-b border-line px-3 text-muted">
          <Search class="size-4 shrink-0" aria-hidden="true" />
          <CommandInput aria-label="Search commands" class="border-b-0 px-0" />
        </div>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandList>
          <CommandGroup>
            <CommandGroupLabel>Suggestions</CommandGroupLabel>
            <CommandItem value="calendar">
              <CommandItemIcon><Calendar /></CommandItemIcon>
              <CommandItemText>Calendar</CommandItemText>
            </CommandItem>
            <CommandItem value="profile">
              <CommandItemIcon><User /></CommandItemIcon>
              <CommandItemText>Profile</CommandItemText>
            </CommandItem>
            <CommandItem value="settings">
              <CommandItemIcon><Settings /></CommandItemIcon>
              <CommandItemText>Settings</CommandItemText>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </DialogContent>
  </Dialog>
  <p class="text-sm text-muted">Ran: {ran || "nothing yet"}</p>
</div>
