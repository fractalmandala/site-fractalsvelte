<script lang="ts">
  import {
    Dialog,
    DialogTrigger,
    DialogBackdrop,
    DialogContent,
    DialogTitle,
    DialogDescription,
    DialogClose,
  } from "@fractaldesign/negentropy-ui/dialog"
</script>

<Dialog presentation="sheet">
  <DialogTrigger>Open sheet</DialogTrigger>
  <DialogBackdrop />
  <DialogContent>
    <DialogTitle>Bottom sheet</DialogTitle>
    <DialogDescription>On a phone this slides up from the bottom and can be swiped away.</DialogDescription>
    <div class="flex justify-end"><DialogClose>Done</DialogClose></div>
  </DialogContent>
</Dialog>
