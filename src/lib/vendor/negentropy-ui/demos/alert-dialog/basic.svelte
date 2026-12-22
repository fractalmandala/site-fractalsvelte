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
</script>

<AlertDialog>
  <AlertDialogTrigger tone="danger">Delete project</AlertDialogTrigger>
  <AlertDialogBackdrop />
  <AlertDialogContent>
    <div class="flex flex-col gap-1.5">
      <AlertDialogTitle>Delete this project?</AlertDialogTitle>
      <AlertDialogDescription>
        This permanently deletes the project, its files and its deployment history
        for everyone on your team.
      </AlertDialogDescription>
    </div>
    <div class="flex justify-end gap-2">
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction tone="danger">Delete</AlertDialogAction>
    </div>
  </AlertDialogContent>
</AlertDialog>
