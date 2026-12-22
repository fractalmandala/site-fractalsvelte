<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import TextareaBasic from "../../demos/textarea/basic.svelte"
  import textareaBasicRaw from "../../demos/textarea/basic.svelte?raw"
  import TextareaControlled from "../../demos/textarea/controlled.svelte"
  import textareaControlledRaw from "../../demos/textarea/controlled.svelte?raw"
  import TextareaAutoResize from "../../demos/textarea/auto-resize.svelte"
  import textareaAutoResizeRaw from "../../demos/textarea/auto-resize.svelte?raw"
  import TextareaShortcut from "../../demos/textarea/shortcut.svelte"
  import textareaShortcutRaw from "../../demos/textarea/shortcut.svelte?raw"
  import TextareaForm from "../../demos/textarea/form.svelte"
  import textareaFormRaw from "../../demos/textarea/form.svelte?raw"
  import TextareaSizes from "../../demos/textarea/sizes.svelte"
  import textareaSizesRaw from "../../demos/textarea/sizes.svelte?raw"
  import TextareaStates from "../../demos/textarea/states.svelte"
  import textareaStatesRaw from "../../demos/textarea/states.svelte?raw"
  import {
    sizeRows,
    resizeRows,
    textareaNegentropyRows,
    textareaSdkRows,
    stateRows,
    submitDetailsRows,
    changeReasonRows,
    controllerRows,
  } from "../data/textarea"

  const installCode = `import { Textarea } from "@fractaldesign/negentropy-ui/textarea"`

  const usageCode = `<script lang="ts">
  import { Textarea } from "@fractaldesign/negentropy-ui/textarea"
<\/script>

<div class="flex w-80 flex-col gap-1.5">
  <label for="basic-message" class="text-sm font-medium text-fg">Message</label>
  <Textarea id="basic-message" rows={4} />
</div>`
</script>

<DemoShow
  title="Basic"
  description="Click the label to focus the field, then type. Enter starts a new line."
  source={textareaBasicRaw}
  component={TextareaBasic}
/>

<Section id="installation" title="Installation">

Textarea is part of Negentropy UI and wraps `@ui-sdk/svelte/textarea`. Install
and import it from the npm package:

<CodeBlock code={installCode} lang="ts" />

It is a single part: `Textarea` renders a native `<textarea>`, so `rows`,
`maxlength`, `spellcheck` and every other native attribute pass through.

</Section>

<Section id="usage" title="Usage">

Give it a visible `<label>` or an `aria-label`. Press **Enter** to start a new
line. Its text is the element's content, so it takes no children.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled with a character count"
  description="bind:value drives the count, and the native maxlength caps the text at 160 characters."
  source={textareaControlledRaw}
  component={TextareaControlled}
/>

<DemoShow
  title="Auto resize"
  description="autoResize grows and shrinks with the text. CSS min-height and max-height bound it; past the maximum it scrolls. Set resize=none so the drag handle doesn't fight it."
  source={textareaAutoResizeRaw}
  component={TextareaAutoResize}
/>

<DemoShow
  title="Submit shortcut"
  description="With mod+enter, Enter still adds a line and Cmd/Ctrl+Enter submits. onSubmit receives the value instead of submitting a form."
  source={textareaShortcutRaw}
  component={TextareaShortcut}
/>

<DemoShow
  title="In a form"
  description="The value submits under name. required blocks an empty message, and a controller clears the field after sending."
  source={textareaFormRaw}
  component={TextareaForm}
/>

</Section>

<Section id="variants" title="Variants">

`size` sets text size and padding; `resize` sets which way the corner drags.
State is exposed as `data-filled`, `data-disabled`, `data-readonly` and
`data-required`.

<DemoShow
  title="Sizes"
  description="Three text sizes with matching padding."
  source={textareaSizesRaw}
  component={TextareaSizes}
/>

<DemoShow
  title="States"
  description="Disabled leaves the tab order and the submitted values. Read-only stays focusable and submitted. Invalid marks the field for assistive technology and turns the border danger."
  source={textareaStatesRaw}
  component={TextareaStates}
/>

<PropsTable caption="size" rows={sizeRows} />

<PropsTable caption="resize" rows={resizeRows} />

</Section>

<Section id="api" title="API reference">

Textarea forwards every native textarea attribute. Its `render` snippet
receives the props to spread and the state; the element's content is its text,
so a `children` snippet is not used.

<PropsTable caption="Textarea — Negentropy props" rows={textareaNegentropyRows} />

<PropsTable caption="Textarea — ui-sdk options" rows={textareaSdkRows} />

<PropsTable caption="State (render snippet)" rows={stateRows} />

<PropsTable caption="TextareaSubmitDetails" rows={submitDetailsRows} />

<PropsTable caption="Change reasons" rows={changeReasonRows} />

<PropsTable caption="createInputController()" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- There is no WAI-ARIA pattern for a multi-line text field. It stays a native `<textarea>`, with standard text editing, selection, spell checking and form behavior.
- Give it a visible `<label>` or an `aria-label`. The label names the field and clicking it focuses the textarea. Keep descriptions and errors in their Field parts so they are associated with it.
- Without `submitShortcut`, **Enter** starts a new line and never submits.
- With `submitShortcut="enter"`, **Enter** submits the form and **Shift+Enter** starts a new line.
- With `submitShortcut="mod+enter"`, **Enter** starts a new line and **Cmd/Ctrl+Enter** submits.
- **Enter** while an input method is composing never submits, so choosing a candidate word is safe.
- The shortcut submits like a submit button, so `required` and the form's own submit handler still apply.
- For `autoResize`, set `min-height` and `max-height` so growth is bounded and the label stays put. Browsers with `field-sizing: content` size it natively; elsewhere it measures on value change, form reset and width change.

</Section>
