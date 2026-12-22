<script lang="ts">
  import {
    TokenInput,
    TokenInputEditor,
    TokenInputToken,
    TokenInputTokenRemove,
    createTokenInputController,
    toText,
    type TokenInputValue,
  } from "@fractaldesign/negentropy-ui/token-input"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { FileText, X } from "@lucide/svelte"

  let value = $state<TokenInputValue>([
    "Review ",
    { type: "file", value: "src/routes.ts", label: "routes.ts" },
  ])
  const prompt = createTokenInputController()
</script>

<div class="flex w-full flex-col gap-3">
  <TokenInput bind:value={value} controller={prompt}>
    {#snippet token(token)}
      <TokenInputToken>
        <FileText aria-hidden="true" />
        {token.label}
        <TokenInputTokenRemove><X aria-hidden="true" /></TokenInputTokenRemove>
      </TokenInputToken>
    {/snippet}
    <TokenInputEditor aria-label="Prompt" />
  </TokenInput>
  <p class="font-mono text-xs text-muted">{toText(value)}</p>
  <div class="flex gap-2">
    <Button
      size="sm"
      tone="outline"
      onclick={() =>
        prompt.insert(
          { type: "file", value: "package.json", label: "package.json" },
          { at: "end" }
        )}
    >
      Attach package.json
    </Button>
    <Button size="sm" tone="outline" onclick={() => prompt.clear()}>Clear</Button>
  </div>
</div>
