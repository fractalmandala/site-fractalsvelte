<script lang="ts">
  import {
    Drawer,
    DrawerTrigger,
    DrawerBackdrop,
    DrawerContent,
    DrawerTitle,
    DrawerDescription,
    DrawerClose,
    DrawerOutlet,
  } from "@fractaldesign/negentropy-ui/drawer"
</script>

<Drawer>
  <div class="w-full max-w-sm">
    <DrawerOutlet
      class="overflow-hidden rounded-xl border border-line bg-surface"
      keyframes={{ scale: [1, 0.94], borderRadius: ["0px", "24px"] }}
    >
      <div class="flex items-center justify-between gap-3 px-3 py-3">
        <span class="text-sm font-semibold text-fg">Inbox</span>
        <DrawerTrigger>Compose</DrawerTrigger>
      </div>
      <ul class="flex flex-col border-t border-line">
        <li class="flex flex-col gap-0.5 border-b border-line px-3 py-2.5">
          <span class="text-sm text-fg">Inès</span>
          <span class="text-xs text-muted">The proofs are back from the printer.</span>
        </li>
        <li class="flex flex-col gap-0.5 px-3 py-2.5">
          <span class="text-sm text-fg">Kofi</span>
          <span class="text-xs text-muted">Lunch on Thursday?</span>
        </li>
      </ul>
    </DrawerOutlet>
  </div>
  <DrawerBackdrop />
  <DrawerContent>
    <div aria-hidden="true" class="mx-auto h-1 w-9 rounded-full bg-line-strong"></div>
    <div class="flex flex-col gap-1">
      <DrawerTitle>New message</DrawerTitle>
      <DrawerDescription>Drag the sheet slowly and watch the inbox behind it.</DrawerDescription>
    </div>
    <DrawerClose class="mt-auto">Send</DrawerClose>
  </DrawerContent>
</Drawer>
