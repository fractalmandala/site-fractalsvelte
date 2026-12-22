<script lang="ts">
  import {
    type TriggerDefinition,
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

  const channels = [
    "announcements",
    "design",
    "design-reviews",
    "engineering",
    "general",
    "launches",
    "support",
  ]

  function searchChannels(query: string, { signal }: { signal: AbortSignal }) {
    return new Promise<string[]>((resolve, reject) => {
      const timer = setTimeout(
        () => resolve(channels.filter((channel) => channel.includes(query.toLowerCase()))),
        400,
      )
      signal.addEventListener("abort", () => {
        clearTimeout(timer)
        reject(signal.reason)
      })
    })
  }

  const triggers: TriggerDefinition[] = [
    { char: "@", items: people },
    { char: "/", boundary: "start", items: ["away", "remind", "search", "status"] },
    { char: "#", type: "channel", items: searchChannels },
  ]
</script>

<div class="flex min-h-56 w-full flex-col items-start gap-3">
  <TriggerMenu {triggers}>
    <label class="flex w-full max-w-md flex-col gap-1.5 text-sm font-medium text-fg">
      Message
      <TriggerMenuInput />
    </label>
    <div class="sr-only"><TriggerMenuStatus /></div>
  </TriggerMenu>
  <p class="text-sm text-muted">Type @, / at the start, or # and a channel name.</p>
</div>
