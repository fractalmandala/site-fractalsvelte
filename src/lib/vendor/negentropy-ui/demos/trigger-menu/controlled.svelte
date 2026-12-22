<script lang="ts">
  import {
    TriggerMenu,
    TriggerMenuInput,
    TriggerMenuStatus,
  } from "@fractaldesign/negentropy-ui/trigger-menu"

  const people = [
    { value: "hollis", label: "Hollis Grant" },
    { value: "ines", label: "Inès Moreau" },
    { value: "kofi", label: "Kofi Mensah" },
    { value: "wren", label: "Wren Takahashi" },
    { value: "tomasz", label: "Tomasz Wójcik" },
  ]

  let open = $state(false)
  let reason = $state("none")
</script>

<div class="flex min-h-52 w-full flex-col items-start gap-3">
  <TriggerMenu
    triggers={[{ char: "@", items: people }]}
    bind:open={open}
    shortcut="ctrl+j"
    onOpenChange={(next, details) => (reason = details.reason)}
  >
    <label class="flex w-full max-w-md flex-col gap-1.5 text-sm font-medium text-fg">
      Message
      <TriggerMenuInput />
    </label>
    <div class="sr-only"><TriggerMenuStatus /></div>
  </TriggerMenu>
  <p class="text-sm text-muted">Open: {open} · last reason: {reason}</p>
</div>
