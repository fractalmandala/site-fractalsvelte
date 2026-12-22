<script lang="ts">
  import {
    Select,
    SelectLabel,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
    SelectItemIndicator,
  } from "@fractaldesign/negentropy-ui/select"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Check, ChevronDown } from "@lucide/svelte"

  const roles = [
    { value: "viewer", label: "Viewer" },
    { value: "commenter", label: "Commenter" },
    { value: "editor", label: "Editor" },
    { value: "admin", label: "Admin" },
  ]

  let role = $state<string | null>("viewer")
  let open = $state(false)
</script>

<div class="flex w-full flex-col items-center gap-4">
  <div class="flex gap-2">
    <Button size="sm" tone="outline" onclick={() => (role = "editor")}>Make editor</Button>
    <Button size="sm" tone="outline" onclick={() => (open = !open)}>Toggle list</Button>
  </div>
  <div class="w-full max-w-64">
    <Select bind:value={role} bind:open>
      <SelectLabel>Role</SelectLabel>
      <SelectTrigger>
        <SelectValue>
          {#snippet children(state)}
            {state.label || "Select a role"}
          {/snippet}
        </SelectValue>
        <ChevronDown aria-hidden="true" />
      </SelectTrigger>
      <SelectContent>
        {#each roles as item (item.value)}
          <SelectItem value={item.value}>
            {item.label}
            <SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator>
          </SelectItem>
        {/each}
      </SelectContent>
    </Select>
  </div>
  <p class="text-sm text-muted">value: {role ?? "null"} · open: {open}</p>
</div>
