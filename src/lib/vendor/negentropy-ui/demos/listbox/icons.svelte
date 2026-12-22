<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIcon } from "@fractaldesign/negentropy-ui/listbox"
  import { Archive, ArrowRight, Mail, Pencil, Star } from "@lucide/svelte"

  const views = [
    { value: "inbox", label: "Inbox", icon: Mail, mirror: false },
    { value: "starred", label: "Starred", icon: Star, mirror: false },
    { value: "drafts", label: "Drafts", icon: Pencil, mirror: false },
    { value: "archive", label: "Archive", icon: Archive, mirror: false },
    { value: "next", label: "Next page", icon: ArrowRight, mirror: true },
  ]
</script>

<div class="w-full max-w-64">
  <Listbox defaultValue="inbox" aria-label="Mailbox">
    {#each views as view (view.value)}
      <ListboxItem value={view.value}>
        <ListboxItemIcon mirror={view.mirror}><view.icon aria-hidden="true" /></ListboxItemIcon>
        {view.label}
      </ListboxItem>
    {/each}
  </Listbox>
</div>
