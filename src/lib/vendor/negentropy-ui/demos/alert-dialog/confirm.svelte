<script lang="ts">
  import {
    AlertDialog,
    AlertDialogBackdrop,
    AlertDialogContent,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogCancel,
    AlertDialogAction,
    createConfirm,
  } from "@fractaldesign/negentropy-ui/alert-dialog"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Trash2 } from "@lucide/svelte"

  const confirmDelete = createConfirm<{ name: string }>()
  let projects = $state(["Acme", "Globex", "Initech"])

  async function remove(name: string) {
    if (await confirmDelete({ name })) {
      projects = projects.filter((project) => project !== name)
    }
  }
</script>

<ul class="flex w-full max-w-xs flex-col gap-2" aria-label="Projects">
  {#each projects as name (name)}
    <li class="flex items-center justify-between gap-3 rounded-md border border-line px-3 py-2 text-sm text-fg">
      {name}
      <Button tone="ghost" size="sm" aria-label="Delete {name}" onclick={() => remove(name)}>
        <Trash2 aria-hidden="true" />
      </Button>
    </li>
  {:else}
    <li class="text-sm text-muted">All projects deleted.</li>
  {/each}
</ul>

<AlertDialog controller={confirmDelete.controller}>
  <AlertDialogBackdrop />
  <AlertDialogContent>
    {#snippet children(state)}
      <div class="flex flex-col gap-1.5">
        <AlertDialogTitle>Delete {(state.payload as { name: string } | undefined)?.name}?</AlertDialogTitle>
        <AlertDialogDescription>The project and its files are deleted for everyone.</AlertDialogDescription>
      </div>
      <div class="flex justify-end gap-2">
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction tone="danger">Delete</AlertDialogAction>
      </div>
    {/snippet}
  </AlertDialogContent>
</AlertDialog>
