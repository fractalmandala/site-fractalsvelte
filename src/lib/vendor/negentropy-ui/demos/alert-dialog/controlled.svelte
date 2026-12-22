<script lang="ts">
  import {
    AlertDialog,
    AlertDialogBackdrop,
    AlertDialogContent,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogCancel,
    AlertDialogAction,
  } from "@fractaldesign/negentropy-ui/alert-dialog"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let open = $state(false)
  let answer = $state("no answer yet")
</script>

<div class="flex flex-col items-center gap-3">
  <Button tone="outline" onclick={() => (open = true)}>Review changes</Button>
  <p class="text-sm text-muted">Last answer: <span class="text-fg">{answer}</span></p>
</div>

<AlertDialog
  bind:open
  onOpenChange={(next, details) => {
    if (!next) answer = details.returnValue ?? details.reason
  }}
>
  <AlertDialogBackdrop />
  <AlertDialogContent>
    <div class="flex flex-col gap-1.5">
      <AlertDialogTitle>Discard unsaved changes?</AlertDialogTitle>
      <AlertDialogDescription>Your edits are lost if you leave without saving.</AlertDialogDescription>
    </div>
    <div class="flex justify-end gap-2">
      <AlertDialogCancel value="keep">Keep editing</AlertDialogCancel>
      <AlertDialogAction>Discard</AlertDialogAction>
    </div>
  </AlertDialogContent>
</AlertDialog>
