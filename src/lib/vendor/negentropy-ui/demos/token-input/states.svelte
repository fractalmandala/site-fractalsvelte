<script lang="ts">
  import {
    TokenInput,
    TokenInputEditor,
    TokenInputToken,
    TokenInputTokenRemove,
    type TokenInputValue,
  } from "@fractaldesign/negentropy-ui/token-input"
  import { FileText, X } from "@lucide/svelte"

  const draft: TokenInputValue = [
    "Explain ",
    { type: "file", value: "src/routes.ts", label: "routes.ts" },
    " in two sentences.",
  ]
</script>

<div class="flex w-full flex-col gap-4">
  <TokenInput disabled defaultValue={draft}>
    {#snippet token(token)}
      <TokenInputToken>
        <FileText aria-hidden="true" />
        {token.label}
        <TokenInputTokenRemove><X aria-hidden="true" /></TokenInputTokenRemove>
      </TokenInputToken>
    {/snippet}
    <TokenInputEditor aria-label="Disabled prompt" />
  </TokenInput>
  <TokenInput readOnly defaultValue={draft}>
    {#snippet token(token)}
      <TokenInputToken>
        <FileText aria-hidden="true" />
        {token.label}
        <TokenInputTokenRemove><X aria-hidden="true" /></TokenInputTokenRemove>
      </TokenInputToken>
    {/snippet}
    <TokenInputEditor aria-label="Read-only prompt" />
  </TokenInput>
</div>
