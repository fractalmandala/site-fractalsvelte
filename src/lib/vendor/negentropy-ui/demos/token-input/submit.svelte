<script lang="ts">
  import {
    TokenInput,
    TokenInputEditor,
    toLabel,
  } from "@fractaldesign/negentropy-ui/token-input"

  let sent = $state<string[]>([])
</script>

<div class="flex w-full flex-col gap-3">
  <TokenInput
    submitShortcut="mod+enter"
    onSubmit={(next) => (sent = [...sent, toLabel(next)])}
  >
    <TokenInputEditor aria-label="Message" />
  </TokenInput>
  {#each sent as message, index (index)}
    <p class="text-sm text-fg">{message}</p>
  {/each}
</div>
