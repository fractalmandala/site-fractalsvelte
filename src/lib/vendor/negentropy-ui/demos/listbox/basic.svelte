<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIndicator } from "@fractaldesign/negentropy-ui/listbox"
  import { Field, FieldLabel, FieldDescription } from "@fractaldesign/negentropy-ui/field"
  import { Check } from "@lucide/svelte"

  const topics = [
    { value: "comments", label: "Comments" },
    { value: "mentions", label: "Mentions" },
    { value: "reactions", label: "Reactions" },
    { value: "sign-ins", label: "New sign-ins" },
    { value: "billing", label: "Billing" },
  ]
</script>

<div class="w-full max-w-64">
  <Field>
    <FieldLabel>Email me about</FieldLabel>
    <Listbox defaultValue="mentions">
      {#each topics as item (item.value)}
        <ListboxItem value={item.value}>
          {item.label}
          <ListboxItemIndicator>
            <Check aria-hidden="true" />
          </ListboxItemIndicator>
        </ListboxItem>
      {/each}
    </Listbox>
    <FieldDescription>Arrow keys choose as they move. The list stays in view.</FieldDescription>
  </Field>
</div>
