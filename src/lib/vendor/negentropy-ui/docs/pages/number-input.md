<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import NumberInputBasic from "../../demos/number-input/basic.svelte"
  import numberInputBasicRaw from "../../demos/number-input/basic.svelte?raw"
  import NumberInputBounds from "../../demos/number-input/bounds.svelte"
  import numberInputBoundsRaw from "../../demos/number-input/bounds.svelte?raw"
  import NumberInputSteps from "../../demos/number-input/steps.svelte"
  import numberInputStepsRaw from "../../demos/number-input/steps.svelte?raw"
  import NumberInputFormats from "../../demos/number-input/formats.svelte"
  import numberInputFormatsRaw from "../../demos/number-input/formats.svelte?raw"
  import NumberInputControlled from "../../demos/number-input/controlled.svelte"
  import numberInputControlledRaw from "../../demos/number-input/controlled.svelte?raw"
  import NumberInputScrub from "../../demos/number-input/scrub.svelte"
  import numberInputScrubRaw from "../../demos/number-input/scrub.svelte?raw"
  import NumberInputControllerDemo from "../../demos/number-input/controller.svelte"
  import numberInputControllerRaw from "../../demos/number-input/controller.svelte?raw"
  import NumberInputStates from "../../demos/number-input/states.svelte"
  import numberInputStatesRaw from "../../demos/number-input/states.svelte?raw"
  import NumberInputSizes from "../../demos/number-input/sizes.svelte"
  import numberInputSizesRaw from "../../demos/number-input/sizes.svelte?raw"
  import {
    sizeRows,
    stateAttrRows,
    rootRows,
    groupRows,
    controlRows,
    buttonRows,
    scrubRows,
    scrubCursorRows,
    stateRows,
    buttonStateRows,
    reasonRows,
    controllerRows,
    keyboardRows,
  } from "../data/number-input"

  const installCode = `import {
  NumberInput,
  NumberInputGroup,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputIncrement,
} from "@fractaldesign/negentropy-ui/number-input"`

  const usageCode = `<script lang="ts">
  import {
    NumberInput,
    NumberInputGroup,
    NumberInputControl,
    NumberInputDecrement,
    NumberInputIncrement,
  } from "@fractaldesign/negentropy-ui/number-input"
  import { Minus, Plus } from "@lucide/svelte"
<\/script>

<div class="flex w-56 flex-col gap-1.5">
  <label for="basic-quantity" class="text-sm font-medium text-fg">Quantity</label>
  <NumberInput defaultValue={1} min={0}>
    <NumberInputGroup>
      <NumberInputDecrement aria-label="Decrease quantity">
        <Minus aria-hidden="true" />
      </NumberInputDecrement>
      <NumberInputControl id="basic-quantity" />
      <NumberInputIncrement aria-label="Increase quantity">
        <Plus aria-hidden="true" />
      </NumberInputIncrement>
    </NumberInputGroup>
  </NumberInput>
</div>`
</script>

<DemoShow
  title="Basic"
  description="Type a number, press ArrowUp or ArrowDown, or hold a step button to repeat. The buttons stay out of the tab order."
  source={numberInputBasicRaw}
  component={NumberInputBasic}
/>

<Section id="installation" title="Installation">

Number Input is part of Negentropy UI and wraps
`@ui-sdk/svelte/number-input`. Import the parts you need from the npm package:

<CodeBlock code={installCode} lang="ts" />

Add `NumberInputScrubArea` and `NumberInputScrubAreaCursor` for drag-to-scrub,
and `createNumberInputController` to drive it from elsewhere.

</Section>

<Section id="usage" title="Usage">

Composition: the root holds the value, the group is the field's box, and the
control and step buttons live inside it.

<CodeBlock code={usageCode} />

Typing updates the value once the text is valid and within bounds. **Enter** or
blur commits it: the text is parsed, clamped, snapped to the step and
formatted. An empty field has the value `null`.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Min and max"
  description="Type 20 and press Enter to clamp it to 8. At either bound that direction's button disables and gets data-at-bound."
  source={numberInputBoundsRaw}
  component={NumberInputBounds}
/>

<DemoShow
  title="Step, large step and small step"
  description="Steps are measured from min. Shift and Page Up/Down use largeStep; Alt/Option with an arrow uses smallStep. Home and End jump to the bounds."
  source={numberInputStepsRaw}
  component={NumberInputSteps}
/>

<DemoShow
  title="Locale format"
  description="Intl.NumberFormat options control the display while the value stays numeric. Percents are fractions: 15% is 0.15. Leave the field to format what you typed."
  source={numberInputFormatsRaw}
  component={NumberInputFormats}
/>

<DemoShow
  title="Controlled"
  description="bind:value follows your state. onValueChange reports each valid change; onValueCommit runs once when the interaction ends — use it for saving."
  source={numberInputControlledRaw}
  component={NumberInputControlled}
/>

<DemoShow
  title="Scrub area"
  description="Drag the label sideways to change the value; right and up increase. Where pointer lock is available the drag continues past the screen edge and the cursor part stands in for the pointer."
  source={numberInputScrubRaw}
  component={NumberInputScrub}
/>

<DemoShow
  title="Controller"
  description="createNumberInputController() steps the field from outside. Pass large: true for a large step. The same controller can drive a scrub area elsewhere, like a toolbar icon."
  source={numberInputControllerRaw}
  component={NumberInputControllerDemo}
/>

<DemoShow
  title="Disabled and read-only"
  description="Disabled can't be focused, changed or submitted. Read-only stays focusable and submitted but stops typing, steps and scrubs."
  source={numberInputStatesRaw}
  component={NumberInputStates}
/>

</Section>

<Section id="variants" title="Variants">

`size` on the group sets the box height; the control and step buttons fill it.
Every part exposes `data-disabled`, `data-readonly`, `data-required` and
`data-scrubbing`.

<DemoShow
  title="Sizes"
  description="Three box heights. The control's text size follows the group."
  source={numberInputSizesRaw}
  component={NumberInputSizes}
/>

<PropsTable caption="NumberInputGroup size" rows={sizeRows} />

<PropsTable caption="State attributes" rows={stateAttrRows} />

</Section>

<Section id="api" title="API reference">

Form options go on the root; native input attributes go on the control. Every
part forwards its attributes plus `render` and `children` snippets, which
receive the part's state.

<PropsTable caption="NumberInput (root)" rows={rootRows} />

<PropsTable caption="NumberInputGroup" rows={groupRows} />

<PropsTable caption="NumberInputControl" rows={controlRows} />

<PropsTable caption="NumberInputIncrement / NumberInputDecrement" rows={buttonRows} />

<PropsTable caption="NumberInputScrubArea" rows={scrubRows} />

<PropsTable caption="NumberInputScrubAreaCursor" rows={scrubCursorRows} />

<PropsTable caption="NumberInputState (every part)" rows={stateRows} />

<PropsTable caption="NumberInputButtonState (step buttons)" rows={buttonStateRows} />

<PropsTable caption="Change reasons" rows={reasonRows} />

<PropsTable caption="createNumberInputController()" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

Follows the keyboard model of the WAI-ARIA spinbutton pattern on a native text
input, so ordinary text editing works too. Give the control a visible `<label>`
or an `aria-label`, and name both step buttons. Each button points to the input
with `aria-controls`.

<PropsTable caption="Keyboard" rows={keyboardRows} />

- The step buttons stay out of the **Tab** order, because the focused input gives the same steps through its arrow keys.
- Holding a step button repeats the step, and commits once when it is released. Holding an arrow key also commits once, when the key comes up.
- A button at its bound is disabled and marked `data-at-bound`. Disabling one button leaves the other working.
- Letters can't be typed. Text that isn't a number goes back to the value when focus leaves, and a typed value outside the bounds is clamped then.
- A field with cents asks for a decimal keypad (`inputmode`), so mobile shows the right keyboard.
- The hidden input submits the plain number under `name`, never the formatted text: a displayed $4.50 submits `4.5`. An empty value submits an empty string.
- The mouse wheel does nothing unless `wheel` is set, and then only while the input has focus — so scrolling the page never changes a value by accident.
- A scrub steps by distance rather than speed, and a scrub that doesn't move commits nothing. `data-scrubbing` marks every part during the drag.
- Set `locale` explicitly when the first server render matters; without it, server markup uses English until the page is interactive.

</Section>
