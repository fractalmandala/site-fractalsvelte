<script lang="ts">
  import {
    Command,
    CommandInput,
    CommandList,
    CommandGroup,
    CommandGroupLabel,
    CommandItem,
    CommandItemIcon,
    CommandItemText,
    CommandEmpty,
    CommandStatus,
  } from "@fractaldesign/negentropy-ui/command"
  import { LoaderCircle, Settings } from "@lucide/svelte"

  let ran = $state("")
  let status = $state<"idle" | "loading">("idle")

  async function deploy() {
    status = "loading"
    await new Promise((resolve) => setTimeout(resolve, 1500))
    status = "idle"
    ran = "deploy"
  }
</script>

<div class="w-full max-w-md space-y-3">
  <Command {status} onAction={deploy}>
    <CommandInput aria-label="Search commands" />
    <CommandStatus>
      {#snippet children(state)}
        {state.loading ? "Working…" : `${state.count} commands`}
      {/snippet}
    </CommandStatus>
    <CommandEmpty>Nothing is loading.</CommandEmpty>
    <CommandList>
      <CommandGroup>
        <CommandGroupLabel>Release</CommandGroupLabel>
        <CommandItem value="deploy">
          <CommandItemIcon>
            {#if status === "loading"}
              <LoaderCircle class="animate-spin" />
            {:else}
              <Settings />
            {/if}
          </CommandItemIcon>
          <CommandItemText>Deploy to production</CommandItemText>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
  <p class="text-sm text-muted">Ran: {ran || "nothing yet"}</p>
</div>
