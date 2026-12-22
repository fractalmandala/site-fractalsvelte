<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import TokenInputBasic from "../../demos/token-input/basic.svelte"
  import tokenInputBasicRaw from "../../demos/token-input/basic.svelte?raw"
  import TokenInputControlled from "../../demos/token-input/controlled.svelte"
  import tokenInputControlledRaw from "../../demos/token-input/controlled.svelte?raw"
  import TokenInputDeletion from "../../demos/token-input/deletion.svelte"
  import tokenInputDeletionRaw from "../../demos/token-input/deletion.svelte?raw"
  import TokenInputControllerDemo from "../../demos/token-input/controller.svelte"
  import tokenInputControllerRaw from "../../demos/token-input/controller.svelte?raw"
  import TokenInputSubmit from "../../demos/token-input/submit.svelte"
  import tokenInputSubmitRaw from "../../demos/token-input/submit.svelte?raw"
  import TokenInputStates from "../../demos/token-input/states.svelte"
  import tokenInputStatesRaw from "../../demos/token-input/states.svelte?raw"
  import {
    tokenDeletionRows,
    submitShortcutRows,
    copyRows,
    stateAttributeRows,
    rootRows,
    editorRows,
    tokenChipRows,
    tokenRemoveRows,
    tokenRows,
    controllerRows,
    codecRows,
  } from "../data/token-input"

  const installCode = `import {
  TokenInput, TokenInputEditor, TokenInputToken, TokenInputTokenRemove,
  createTokenInputController, toText, toLabel, fromText,
} from "@fractaldesign/negentropy-ui/token-input"`

  const usageCode = `<script lang="ts">
  import {
    TokenInput, TokenInputEditor, type TokenInputValue,
  } from "@fractaldesign/negentropy-ui/token-input"

  const draft: TokenInputValue = [
    "Explain ",
    { type: "file", value: "src/routes.ts", label: "routes.ts" },
  ]
<\/script>

<TokenInput defaultValue={draft}>
  <TokenInputEditor aria-label="Prompt" />
</TokenInput>`
</script>

<DemoShow
  title="Tags with remove buttons"
  description="Type to edit the text. Press a token's remove button, or put the caret after it and press Backspace. The Field label names the editor."
  source={tokenInputBasicRaw}
  component={TokenInputBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/token-input`,
which also re-exports the codec helpers `toText`, `toLabel`, `fromText` and
`defaultCodec`.

<CodeBlock code={installCode} lang="ts" />

A value is an array of text and tokens. Each token has a `type`, a `value` for
your app and a `label` for the reader. The editor manages its own content, so
let it render that content and use the `token` snippet for custom token markup.

</Section>

<Section id="usage" title="Usage">

`TokenInput` holds the value and `TokenInputEditor` is the text people edit.
Without a `token` snippet each token shows its label. Add a Trigger Menu
inside it when you want suggestions as someone types `@` or `/`; on its own,
your code supplies the tokens.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled"
  description="bind:value holds text and tokens. toText serializes it for display; the controller inserts at the end and clears, each as one undoable step."
  source={tokenInputControlledRaw}
  component={TokenInputControlled}
/>

<DemoShow
  title="What Backspace does"
  description="Click just after routes.ts and press Backspace. whole removes it in one press, select selects it first, revert turns it back into editable text. Undo to try another mode."
  source={tokenInputDeletionRaw}
  component={TokenInputDeletion}
/>

<DemoShow
  title="Controller and pending tokens"
  description="Attach README and watch it load: resolve keeps the token pending until it settles. Show path relabels it without an undo step; Remove first, Undo and Clear are each one step."
  source={tokenInputControllerRaw}
  component={TokenInputControllerDemo}
/>

<DemoShow
  title="Submit shortcut"
  description="With mod+enter, Enter starts a new line and Command or Control+Enter sends. An open suggestion menu or an active input method takes precedence over sending."
  source={tokenInputSubmitRaw}
  component={TokenInputSubmit}
/>

<DemoShow
  title="Disabled and read-only"
  description="A disabled input can't be focused or changed and isn't submitted. A read-only one stays focusable and submitted, and its remove buttons hide."
  source={tokenInputStatesRaw}
  component={TokenInputStates}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="tokenDeletion" rows={tokenDeletionRows} />

<PropsTable caption="submitShortcut" rows={submitShortcutRows} />

<PropsTable caption="copy" rows={copyRows} />

<PropsTable caption="State attributes for styling" rows={stateAttributeRows} />

Without a `token` snippet, the element that holds each token
(`data-slot="token-input-host"`) carries the same attributes, so you can style
tokens without one.

</Section>

<Section id="api" title="API reference">

The root renders no element of its own: it holds the value, renders its
children and adds a hidden textarea when it has a `name`. Every other part
forwards all native attributes and the `render` and `children` snippets.

<PropsTable caption="TokenInput (root)" rows={rootRows} />

<PropsTable caption="TokenInputEditor" rows={editorRows} />

The editor also forwards ui-sdk's empty-state hint prop unchanged, and the
wrapper already renders it through `data-empty`. Its name and the matching
attribute selector are listed in the ui-sdk `token-input` reference under
TokenInputEditor.

<PropsTable caption="TokenInputToken" rows={tokenChipRows} />

<PropsTable caption="TokenInputTokenRemove" rows={tokenRemoveRows} />

<PropsTable caption="Token" rows={tokenRows} />

<PropsTable caption="Controller" rows={controllerRows} />

<PropsTable caption="TokenCodec" rows={codecRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- The editor is a multiline text box: it has the `textbox` role with `aria-multiline`. A Trigger Menu inside it adds `aria-autocomplete` and `aria-haspopup`.
- Give it a visible label through a [Field](/negentropy-ui/field), or an `aria-label`.
- Each token reads as its label and its kind, like "routes.ts file", and inserting or removing one is announced. `getTokenDescription` changes what it says besides the label.
- **Backspace** and **Delete** remove the token before or after the caret, as `tokenDeletion` says.
- **ArrowLeft** and **ArrowRight** move the caret past a token in one press; the caret never stops inside one.
- **Enter** submits, or chooses the highlighted suggestion while a trigger menu is open. **Shift+Enter** starts a new line. With `submitShortcut="mod+enter"`, **Command/Control+Enter** submits and Enter starts a new line.
- **Command/Control+Z** undoes; **Shift+Command+Z** or **Control+Y** redoes. Typing is grouped; pastes and token changes are steps.
- The remove part is hidden from assistive technology on purpose: the keyboard's way to remove a token is Backspace, and pressing it keeps focus in the editor.
- Typing keeps the browser's spelling, autocorrect and input method support. Enter while an input method composes doesn't submit.

</Section>
