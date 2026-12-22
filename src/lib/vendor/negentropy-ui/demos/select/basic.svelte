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
  import { Check, ChevronDown } from "@lucide/svelte"

  const roles = [
    { value: "viewer", label: "Viewer" },
    { value: "commenter", label: "Commenter" },
    { value: "editor", label: "Editor" },
    { value: "admin", label: "Admin" },
  ]
</script>

<div class="w-full max-w-64">
  <Select defaultValue="editor">
    <SelectLabel>Role</SelectLabel>
    <SelectTrigger>
      <SelectValue />
      <ChevronDown aria-hidden="true" />
    </SelectTrigger>
    <SelectContent>
      {#each roles as item (item.value)}
        <SelectItem value={item.value}>
          {item.label}
          <SelectItemIndicator>
            <Check aria-hidden="true" />
          </SelectItemIndicator>
        </SelectItem>
      {/each}
    </SelectContent>
  </Select>
</div>
