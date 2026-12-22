<script lang="ts">
  import {
    TokenInput,
    TokenInputEditor,
    TokenInputToken,
    TokenInputTokenRemove,
    createTokenInputController,
    type Token,
    type TokenInputValue,
  } from "@fractaldesign/negentropy-ui/token-input"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { FileText, X } from "@lucide/svelte"

  const draft: TokenInputValue = [
    "Explain ",
    { type: "file", value: "src/routes.ts", label: "routes.ts" },
    " in two sentences.",
  ]
  const files = createTokenInputController()
  const loadFile = () => new Promise<void>((resolve) => setTimeout(resolve, 800))
  const firstToken = () =>
    files.getValue().find((segment): segment is Token => typeof segment !== "string")
  const keepFocus = (event: MouseEvent) => event.preventDefault()
</script>

<div class="flex w-full flex-col gap-3">
  <div class="flex flex-wrap gap-2">
    <Button
      size="sm"
      tone="outline"
      onmousedown={keepFocus}
      onclick={() =>
        files.insert(
          { type: "file", value: "README.md", label: "README.md" },
          { at: "end", resolve: loadFile() }
        )}
    >
      Attach README
    </Button>
    <Button
      size="sm"
      tone="outline"
      onmousedown={keepFocus}
      onclick={() => {
        const token = firstToken()
        if (token) files.updateToken(token.id!, { label: token.value })
      }}
    >
      Show path
    </Button>
    <Button
      size="sm"
      tone="outline"
      onmousedown={keepFocus}
      onclick={() => {
        const token = firstToken()
        if (token) files.removeToken(token.id!)
      }}
    >
      Remove first
    </Button>
    <Button size="sm" tone="outline" onmousedown={keepFocus} onclick={() => files.undo()}>
      Undo
    </Button>
    <Button size="sm" tone="outline" onmousedown={keepFocus} onclick={() => files.clear()}>
      Clear
    </Button>
  </div>
  <TokenInput controller={files} defaultValue={draft}>
    {#snippet token(token)}
      <TokenInputToken>
        <FileText aria-hidden="true" />
        {token.label}
        <TokenInputTokenRemove><X aria-hidden="true" /></TokenInputTokenRemove>
      </TokenInputToken>
    {/snippet}
    <TokenInputEditor aria-label="Prompt" />
  </TokenInput>
</div>
