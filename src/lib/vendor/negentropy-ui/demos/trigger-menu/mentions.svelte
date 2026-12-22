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

  let chosen = $state("none")
</script>

<div class="flex min-h-56 w-full flex-col items-start gap-3">
  <TriggerMenu
    triggers={[{ char: "@", type: "mention", items: people }]}
    onSelect={(value) => {
      chosen = value
    }}
  >
    <label class="flex w-full max-w-md flex-col gap-1.5 text-sm font-medium text-fg">
      Message
      <TriggerMenuInput />
    </label>
    <div class="sr-only"><TriggerMenuStatus /></div>
  </TriggerMenu>
  <p class="text-sm text-muted">Inserted {chosen}</p>
</div>
