<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import InputBasic from "../../demos/input/basic.svelte"
  import inputBasicRaw from "../../demos/input/basic.svelte?raw"
  import InputControlled from "../../demos/input/controlled.svelte"
  import inputControlledRaw from "../../demos/input/controlled.svelte?raw"
  import InputGroupDemo from "../../demos/input/group.svelte"
  import inputGroupRaw from "../../demos/input/group.svelte?raw"
  import InputSearch from "../../demos/input/search.svelte"
  import inputSearchRaw from "../../demos/input/search.svelte?raw"
  import InputFilter from "../../demos/input/filter.svelte"
  import inputFilterRaw from "../../demos/input/filter.svelte?raw"
  import InputControllerDemo from "../../demos/input/controller.svelte"
  import inputControllerRaw from "../../demos/input/controller.svelte?raw"
  import InputSizes from "../../demos/input/sizes.svelte"
  import inputSizesRaw from "../../demos/input/sizes.svelte?raw"
  import InputStates from "../../demos/input/states.svelte"
  import inputStatesRaw from "../../demos/input/states.svelte?raw"
  import {
    sizeRows,
    stateAttributeRows,
    inputNegentropyRows,
    inputSdkRows,
    inputGroupRows,
    inputClearRows,
    inputStateRows,
    groupStateRows,
    changeReasonRows,
    controllerRows,
  } from "../data/input"

  const installCode = `import { Input, InputGroup, InputClear } from "@fractaldesign/negentropy-ui/input"`

  const usageCode = `<script lang="ts">
  import { Input } from "@fractaldesign/negentropy-ui/input"
<\/script>

<div class="flex w-64 flex-col gap-1.5">
  <label for="basic-name" class="text-sm font-medium text-fg">Name</label>
  <Input id="basic-name" defaultValue="Hollis Grant" />
</div>`
</script>

<DemoShow
  title="Basic"
  description="An uncontrolled field with a visible label. Click the label to focus it."
  source={inputBasicRaw}
  component={InputBasic}
/>

<Section id="installation" title="Installation">

Input is part of Negentropy UI and wraps `@ui-sdk/svelte/input`. Import the
parts you need:

<CodeBlock code={installCode} lang="ts" />

The behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`. Every native input attribute passes straight through to the
element.

</Section>

<Section id="usage" title="Usage">

`Input` renders a native `<input>`. Give it a visible `<label>` or an
`aria-label`, and start it with `defaultValue` or control it with `bind:value`.

<CodeBlock code={usageCode} />

Composition: `Input` alone, or `InputGroup` holding an `Input` and an
`InputClear`.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled"
  description="bind:value keeps the field and your state in sync. Every keystroke survives, and the greeting updates as you type."
  source={inputControlledRaw}
  component={InputControlled}
/>

<DemoShow
  title="Input group"
  description="Text around the field reads as part of the value. Pressing https:// focuses the input; Clear empties it and returns focus."
  source={inputGroupRaw}
  component={InputGroupDemo}
/>

<DemoShow
  title="Search"
  description="A leading icon and a clear button. The clear button only exists while there is text to clear."
  source={inputSearchRaw}
  component={InputSearch}
/>

<DemoShow
  title="Filtering what's typed"
  description="details.cancel() rejects a change and restores the previous text and caret position."
  source={inputFilterRaw}
  component={InputFilter}
/>

<DemoShow
  title="Controller"
  description="createInputController() drives the field from outside. Writes report the imperative reason, just like typing."
  source={inputControllerRaw}
  component={InputControllerDemo}
/>

</Section>

<Section id="variants" title="Variants">

`size` sets the height and padding. State is exposed as `data-filled`,
`data-disabled`, `data-readonly` and `data-required`, so you can style it
without extra props.

<DemoShow
  title="Sizes"
  description="Three heights. Inside a group the field fills the group's box."
  source={inputSizesRaw}
  component={InputSizes}
/>

<DemoShow
  title="States"
  description="Disabled leaves the tab order and the submitted values. Read-only stays focusable, selectable and submitted. Required marks the field for native validation."
  source={inputStatesRaw}
  component={InputStates}
/>

<PropsTable caption="size" rows={sizeRows} />

<PropsTable caption="State attributes" rows={stateAttributeRows} />

</Section>

<Section id="api" title="API reference">

Every part forwards all native attributes plus its `render` and `children`
snippets, which receive the part's state.

<PropsTable caption="Input — Negentropy props" rows={inputNegentropyRows} />

<PropsTable caption="Input — ui-sdk options" rows={inputSdkRows} />

<PropsTable caption="InputGroup" rows={inputGroupRows} />

<PropsTable caption="InputClear" rows={inputClearRows} />

<PropsTable caption="State — Input" rows={inputStateRows} />

<PropsTable caption="State — InputGroup and InputClear" rows={groupStateRows} />

<PropsTable caption="Change reasons" rows={changeReasonRows} />

<PropsTable caption="createInputController()" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Give the input a visible `<label>` or an `aria-label`. The label names the field, and clicking it focuses the input.
- The field stays a native `<input>`, so standard text editing, selection, autocomplete and form behavior all work. There is no extra ARIA pattern to learn.
- Give `InputClear` an accessible name such as **Clear search**. It renders only while there is text to clear, empties the field, reports `clear-press` and returns focus to the input. It hides while the field is disabled.
- Pressing an `InputGroup`'s text or icons focuses the field. That text is display content, not part of the submitted value.
- A required input marks its label required. An invalid input is marked once the form tries to submit, and a Field associates its error with the field.
- For a group's focus ring, style `:has(input:focus-visible)` — the wrapper already does — so a focused button inside the group keeps its own ring.
- A canceled change keeps the text and caret as they were, and waits for an IME to finish composing before restoring it.

</Section>
