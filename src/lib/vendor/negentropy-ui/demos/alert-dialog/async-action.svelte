<script lang="ts">
  import {
    AlertDialog,
    AlertDialogTrigger,
    AlertDialogBackdrop,
    AlertDialogContent,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogCancel,
    AlertDialogAction,
  } from "@fractaldesign/negentropy-ui/alert-dialog"

  let attempts = 0

  async function deleteProject() {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    if (attempts++ === 0) throw new Error("Couldn't delete the project.")
  }
</script>

<AlertDialog pendingAnnouncement="Deleting project">
  <AlertDialogTrigger tone="danger">Delete project</AlertDialogTrigger>
  <AlertDialogBackdrop />
  <AlertDialogContent>
    <div class="flex flex-col gap-1.5">
      <AlertDialogTitle>Delete project?</AlertDialogTitle>
      <AlertDialogDescription>The first attempt fails so you can try again.</AlertDialogDescription>
    </div>
    <AlertDialogAction tone="danger" action={deleteProject}>
      {#snippet render({ props, state })}
        <div class="flex flex-col gap-3">
          {#if state.error}
            <p role="alert" class="text-sm text-danger">
              {state.error instanceof Error ? state.error.message : "Something went wrong."}
            </p>
          {/if}
          <div class="flex justify-end gap-2">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <button {...props}>
              {state.pending ? "Deleting…" : state.error ? "Try again" : "Delete"}
            </button>
          </div>
        </div>
      {/snippet}
    </AlertDialogAction>
  </AlertDialogContent>
</AlertDialog>
