<script lang="ts">
  import {
    Select,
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

  const sizes = ["sm", "md", "lg"] as const
</script>

<div class="flex w-full max-w-64 flex-col gap-3">
  {#each sizes as size (size)}
    <Select defaultValue="editor">
      <SelectTrigger {size}>
        <SelectValue />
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
  {/each}
</div>
