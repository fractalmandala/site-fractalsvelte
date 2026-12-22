<script lang="ts">
  import {
    Tooltip,
    TooltipTrigger,
    TooltipContent,
  } from "@fractaldesign/negentropy-ui/tooltip"
  import { Check, Copy } from "@lucide/svelte"

  const command = "pnpm add negentropy-ui"
  let copied = $state(false)
</script>

<div class="flex items-center gap-2">
  <code class="rounded-md border border-line bg-elevated px-2.5 py-1.5 font-mono text-sm text-fg">{command}</code>
  <Tooltip
    closeOnPress={false}
    onOpenChangeComplete={(open) => {
      if (!open) copied = false
    }}
  >
    <TooltipTrigger
      tone="ghost"
      size="icon"
      aria-label={copied ? "Copied" : "Copy"}
      onclick={() => {
        navigator.clipboard?.writeText(command).catch(() => {})
        copied = true
      }}
    >
      {#if copied}
        <Check aria-hidden="true" />
      {:else}
        <Copy aria-hidden="true" />
      {/if}
    </TooltipTrigger>
    <TooltipContent>{copied ? "Copied" : "Copy"}</TooltipContent>
  </Tooltip>
</div>
