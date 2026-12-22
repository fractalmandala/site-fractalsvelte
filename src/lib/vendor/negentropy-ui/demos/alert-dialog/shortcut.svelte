<script lang="ts">
  import {
    AlertDialog,
    AlertDialogTrigger,
    AlertDialogBackdrop,
    AlertDialogContent,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogClose,
    AlertDialogShortcut,
  } from "@fractaldesign/negentropy-ui/alert-dialog"
</script>

<AlertDialog>
  <AlertDialogTrigger tone="outline" shortcut="mod+shift+h">
    Clear history
    <AlertDialogShortcut />
  </AlertDialogTrigger>
  <AlertDialogBackdrop />
  <AlertDialogContent>
    <div class="flex flex-col gap-1.5">
      <AlertDialogTitle>Clear your history?</AlertDialogTitle>
      <AlertDialogDescription>Recent searches and visited pages are removed from this device.</AlertDialogDescription>
    </div>
    <div class="flex justify-end gap-2">
      <AlertDialogClose tone="outline">Cancel</AlertDialogClose>
      <AlertDialogClose value="confirm">Clear</AlertDialogClose>
    </div>
  </AlertDialogContent>
</AlertDialog>
