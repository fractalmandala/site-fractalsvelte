<script lang="ts">
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import {
    Dialog,
    DialogBackdrop,
    DialogContent,
    DialogTitle,
    DialogDescription,
    DialogClose,
  } from "@fractaldesign/negentropy-ui/dialog"

  let open = $state(false)
</script>

<div class="flex flex-col items-center gap-3">
  <Button onclick={() => (open = true)}>Open dialog</Button>
  <Dialog bind:open>
    <DialogBackdrop />
    <DialogContent>
      <DialogTitle>Controlled</DialogTitle>
      <DialogDescription>Open state lives in the parent.</DialogDescription>
      <div class="flex justify-end gap-2">
        <Button tone="ghost" onclick={() => (open = false)}>Cancel</Button>
        <DialogClose>Done</DialogClose>
      </div>
    </DialogContent>
  </Dialog>
  <p class="text-sm text-muted">open: <span class="font-mono text-accent">{open}</span></p>
</div>
