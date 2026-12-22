<script lang="ts">
  import {
    TriggerMenu,
    TriggerMenuInput,
    TriggerMenuHint,
    TriggerMenuStatus,
  } from "@fractaldesign/negentropy-ui/trigger-menu"

  const commands = [
    {
      value: "status",
      label: "status",
      arguments: [
        { name: "status", hint: "<status>", required: true, items: ["available", "busy", "away"] },
        { name: "until", hint: "[until]", items: ["30m", "1h", "4h", "today"] },
      ],
    },
    { value: "search", label: "search", arguments: [{ name: "query", hint: "<query>", required: true }] },
    { value: "away", label: "away", after: "submit" as const },
    { value: "clear", label: "clear" },
  ]

  let sent = $state("none")
</script>

<div class="flex min-h-56 w-full flex-col items-start gap-3">
  <form
    class="flex w-full max-w-md flex-col gap-3"
    onsubmit={(event) => {
      event.preventDefault()
      sent = String(new FormData(event.currentTarget).get("message"))
    }}
  >
    <TriggerMenu
      triggers={[{ char: "/", boundary: "start", type: "command", items: commands }]}
      onSelect={(value, details) => {
        sent = ["/" + value, ...Object.values(details.arguments)].join(" ")
      }}
    >
      <label class="flex flex-col gap-1.5 text-sm font-medium text-fg">
        Command
        <TriggerMenuInput name="message" />
      </label>
      <TriggerMenuHint />
      <div class="sr-only"><TriggerMenuStatus /></div>
    </TriggerMenu>
  </form>
  <p class="text-sm text-muted">Sent {sent}</p>
</div>
