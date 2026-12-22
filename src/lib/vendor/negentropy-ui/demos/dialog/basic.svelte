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
  import { X } from "@lucide/svelte"
</script>

<Dialog>
  <DialogTrigger>Share</DialogTrigger>
  <DialogBackdrop />
  <DialogContent>
    <DialogTitle>Share link</DialogTitle>
    <DialogDescription>Anyone with this link can view this.</DialogDescription>
    <div class="flex justify-end">
      <DialogClose>Done</DialogClose>
    </div>
    <DialogClose tone="ghost" aria-label="Close" class="absolute right-3 top-3 h-7 w-7 p-0">
      <X aria-hidden="true" />
    </DialogClose>
  </DialogContent>
</Dialog>
