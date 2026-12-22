<script lang="ts">
  import {
    TokenInput,
    TokenInputEditor,
    TokenInputToken,
    type TokenDeletion,
    type TokenInputValue,
  } from "@fractaldesign/negentropy-ui/token-input"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { FileText } from "@lucide/svelte"

  const draft: TokenInputValue = [
    "Explain ",
    { type: "file", value: "src/routes.ts", label: "routes.ts" },
    " in two sentences.",
  ]
  const modes: TokenDeletion[] = ["whole", "select", "revert"]
  let deletion = $state<TokenDeletion>("whole")
</script>

<div class="flex w-full flex-col gap-3">
  <div class="flex gap-2">
    {#each modes as mode (mode)}
      <Button
        size="sm"
        tone={deletion === mode ? "solid" : "outline"}
        onclick={() => (deletion = mode)}
      >
        {mode}
      </Button>
    {/each}
  </div>
  <TokenInput tokenDeletion={deletion} defaultValue={draft}>
    {#snippet token(token)}
      <TokenInputToken>
        <FileText aria-hidden="true" />
        {token.label}
      </TokenInputToken>
    {/snippet}
    <TokenInputEditor aria-label="Prompt" />
  </TokenInput>
</div>
