<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import OTPInputBasic from "../../demos/otp-input/basic.svelte"
  import otpInputBasicRaw from "../../demos/otp-input/basic.svelte?raw"
  import OTPInputControlled from "../../demos/otp-input/controlled.svelte"
  import otpInputControlledRaw from "../../demos/otp-input/controlled.svelte?raw"
  import OTPInputAlphanumeric from "../../demos/otp-input/alphanumeric.svelte"
  import otpInputAlphanumericRaw from "../../demos/otp-input/alphanumeric.svelte?raw"
  import OTPInputComplete from "../../demos/otp-input/complete.svelte"
  import otpInputCompleteRaw from "../../demos/otp-input/complete.svelte?raw"
  import OTPInputSizes from "../../demos/otp-input/sizes.svelte"
  import otpInputSizesRaw from "../../demos/otp-input/sizes.svelte?raw"
  import OTPInputStates from "../../demos/otp-input/states.svelte"
  import otpInputStatesRaw from "../../demos/otp-input/states.svelte?raw"
  import OTPInputInvalid from "../../demos/otp-input/invalid.svelte"
  import otpInputInvalidRaw from "../../demos/otp-input/invalid.svelte?raw"
  import {
    sizeRows,
    patternRows,
    stateAttributeRows,
    rootRows,
    groupRows,
    slotRows,
    separatorRows,
    stateRows,
    controllerRows,
  } from "../data/otp-input"

  const installCode = `import {
  OTPInput, OTPInputGroup, OTPInputSlot, OTPInputSeparator,
  createOTPInputController,
} from "@fractaldesign/negentropy-ui/otp-input"`

  const usageCode = `<script lang="ts">
  import { OTPInput, OTPInputGroup, OTPInputSlot } from "@fractaldesign/negentropy-ui/otp-input"
<\/script>

<OTPInput maxLength={4} aria-label="Verification code">
  <OTPInputGroup>
    {#each [0, 1, 2, 3] as index (index)}
      <OTPInputSlot {index} />
    {/each}
  </OTPInputGroup>
</OTPInput>`
</script>

<DemoShow
  title="Basic"
  description="Type a six-digit code or paste 123-456. Click a slot to edit it, use the arrow keys to move, and your usual undo shortcut to undo."
  source={otpInputBasicRaw}
  component={OTPInputBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/otp-input`.
Install and import them from the npm package:

<CodeBlock code={installCode} lang="ts" />

Groups and separators change the presentation of one value. They create no
extra fields and no extra tab stops: the slots display a single native input,
which handles selection, paste, undo, form submission and autofill with
`autocomplete="one-time-code"`.

</Section>

<Section id="usage" title="Usage">

Set `maxLength` to the code's length and render that many slots, each with its
zero-based `index`. The default length is six. Name the input with a [Field](/negentropy-ui/field)
label or `aria-label`.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled, with a controller"
  description="bind:value holds the code. A controller fills, clears and focuses it from another control; writes pass through the same filtering and callbacks as typing."
  source={otpInputControlledRaw}
  component={OTPInputControlled}
/>

<DemoShow
  title="Alphanumeric"
  description="pattern accepts digits, letters, alphanumeric or a regular expression. Pasting ab12-cd34 drops the hyphen and fills all eight slots."
  source={otpInputAlphanumericRaw}
  component={OTPInputAlphanumeric}
/>

<DemoShow
  title="On complete"
  description="onValueCommit runs when a change fills every slot — typing, paste, autofill or a controller write. Changing an already-full code runs it again; deleting one does not."
  source={otpInputCompleteRaw}
  component={OTPInputComplete}
/>

<DemoShow
  title="Sizes"
  description="size on the root sets every slot's box through the group, so the slots stay in step."
  source={otpInputSizesRaw}
  component={OTPInputSizes}
/>

<DemoShow
  title="Disabled and read-only"
  description="A disabled code can't be focused, changed or submitted. A read-only code stays focusable and submitted, but can't change."
  source={otpInputStatesRaw}
  component={OTPInputStates}
/>

<DemoShow
  title="Rejected by the server"
  description="Inside a Field, invalid marks the input with aria-invalid and connects the FieldError. Edit any digit to clear it."
  source={otpInputInvalidRaw}
  component={OTPInputInvalid}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="OTPInput size" rows={sizeRows} />

<PropsTable caption="OTPInput pattern" rows={patternRows} />

<PropsTable caption="State attributes for styling" rows={stateAttributeRows} />

Slots keep `position: relative` so the caret stays inside them, and join with a
shared border. An invalid code turns the slot borders danger through the
input's `aria-invalid`. The caret animation is disabled under
`prefers-reduced-motion`.

</Section>

<Section id="api" title="API reference">

`id`, `autofocus`, `aria-label`, `aria-labelledby`, `aria-describedby` and
`aria-invalid` go to the input; every other attribute goes to the root. All
parts forward the `render` and `children` snippets.

<PropsTable caption="OTPInput (root)" rows={rootRows} />

<PropsTable caption="OTPInputGroup" rows={groupRows} />

<PropsTable caption="OTPInputSlot" rows={slotRows} />

<PropsTable caption="OTPInputSeparator" rows={separatorRows} />

<PropsTable caption="State (snippets)" rows={stateRows} />

<PropsTable caption="Controller and change reasons" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Name the input with a `FieldLabel`, a native label, `aria-label` or `aria-labelledby`. Screen readers encounter one input holding the whole code; the slots, groups and separators are hidden from them.
- **Arrow keys**, **Home** and **End** move the selection between slots. Typing replaces the selected character.
- **Backspace** deletes the last character. Pressing a filled slot lets you retype it.
- Your usual shortcuts undo and redo: **Command/Control+Z** and **Shift+Command+Z** or **Control+Y**.
- Pasting a code such as `123-456` removes the separators and fills every slot. Characters the pattern doesn't accept are ignored.
- The input asks for a one-time code and a numeric keyboard, so phones offer a code from a message and password managers fill it.
- Set `name` to submit the code. `required` blocks an empty code, and a partial code fails length validation: a typed partial code reports `tooShort`.
- A disabled code can't be typed into. Keep `position: relative` on each slot so its caret stays inside it.

</Section>
