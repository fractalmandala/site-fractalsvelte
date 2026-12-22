<script lang="ts">
  import {
    Command,
    CommandInput,
    CommandList,
    CommandGroup,
    CommandGroupLabel,
    CommandItem,
    CommandEmpty,
    createCommandController,
  } from "@fractaldesign/negentropy-ui/command"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const controller = createCommandController()
  let ran = $state("")
  let query = $state("")
  let value = $state<string | null>(null)
</script>

<div class="w-full max-w-md space-y-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => controller.setQuery("bill")}>Search "bill"</Button>
    <Button size="sm" tone="outline" onclick={() => controller.setQuery("")}>Clear</Button>
    <Button size="sm" onclick={() => controller.run()}>Run highlighted</Button>
  </div>
  <Command {controller} bind:query bind:value onAction={(v) => (ran = v)}>
    <CommandInput aria-label="Search commands" />
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandList>
      <CommandGroup>
        <CommandGroupLabel>Settings</CommandGroupLabel>
        <CommandItem value="profile">Profile</CommandItem>
        <CommandItem value="billing">Billing</CommandItem>
        <CommandItem value="settings">Settings</CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
  <p class="text-sm text-muted">
    Query: {query || "empty"} · Highlighted: {value ?? "none"} · Ran: {ran || "nothing yet"}
  </p>
</div>
