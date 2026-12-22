<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIndicator } from "@fractaldesign/negentropy-ui/listbox"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Check } from "@lucide/svelte"

  const topics = [
    { value: "comments", label: "Comments" },
    { value: "mentions", label: "Mentions" },
    { value: "reactions", label: "Reactions" },
    { value: "sign-ins", label: "New sign-ins" },
    { value: "billing", label: "Billing" },
  ]

  let topic = $state<string | null>("mentions")
  let topicReason = $state("none yet")
</script>

<div class="flex w-full flex-col items-center gap-4">
  <div class="flex gap-2">
    <Button size="sm" tone="outline" onclick={() => (topic = "billing")}>Billing</Button>
    <Button size="sm" tone="outline" onclick={() => (topic = null)}>Clear</Button>
  </div>
  <div class="w-full max-w-64">
    <Listbox
      bind:value={topic}
      onValueChange={(value: unknown, details: { reason: string }) => (topicReason = `${String(value ?? "null")} (${details.reason})`)}
      aria-label="Email topic"
    >
      {#each topics as item (item.value)}
        <ListboxItem value={item.value}>
          {item.label}
          <ListboxItemIndicator><Check aria-hidden="true" /></ListboxItemIndicator>
        </ListboxItem>
      {/each}
    </Listbox>
  </div>
  <p class="text-sm text-muted">value: {topic ?? "null"} · last change: {topicReason}</p>
</div>
