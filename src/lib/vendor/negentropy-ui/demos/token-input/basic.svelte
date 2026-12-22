<script lang="ts">
  import { Field, FieldLabel } from "@fractaldesign/negentropy-ui/field"
  import {
    TokenInput,
    TokenInputEditor,
    TokenInputToken,
    TokenInputTokenRemove,
    type TokenInputValue,
  } from "@fractaldesign/negentropy-ui/token-input"
  import { X } from "@lucide/svelte"

  const draft: TokenInputValue = [
    "Ship ",
    { type: "tag", value: "svelte", label: "svelte" },
    " and ",
    { type: "tag", value: "a11y", label: "a11y" },
  ]
</script>

<Field>
  <FieldLabel>Tags</FieldLabel>
  <TokenInput defaultValue={draft}>
    {#snippet token(token)}
      <TokenInputToken>
        {token.label}
        <TokenInputTokenRemove><X aria-hidden="true" /></TokenInputTokenRemove>
      </TokenInputToken>
    {/snippet}
    <TokenInputEditor />
  </TokenInput>
</Field>
