<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import FieldBasic from "../../demos/field/basic.svelte"
  import fieldBasicRaw from "../../demos/field/basic.svelte?raw"
  import FieldValidation from "../../demos/field/validation.svelte"
  import fieldValidationRaw from "../../demos/field/validation.svelte?raw"
  import FieldServerError from "../../demos/field/server-error.svelte"
  import fieldServerErrorRaw from "../../demos/field/server-error.svelte?raw"
  import FieldFieldSet from "../../demos/field/field-set.svelte"
  import fieldFieldSetRaw from "../../demos/field/field-set.svelte?raw"
  import FieldSelect from "../../demos/field/select.svelte"
  import fieldSelectRaw from "../../demos/field/select.svelte?raw"
  import FieldStates from "../../demos/field/states.svelte"
  import fieldStatesRaw from "../../demos/field/states.svelte?raw"
  import {
    stateAttributeRows,
    compositionRows,
    rootRows,
    fieldLabelRows,
    fieldDescriptionRows,
    fieldErrorRows,
    fieldControlRows,
    fieldSetRows,
    stateRows,
  } from "../data/field"

  const installCode = `import {
  Field, FieldLabel, FieldDescription, FieldError, FieldControl,
  FieldSet, FieldLegend, FieldGroup,
} from "@fractaldesign/negentropy-ui/field"`

  const usageCode = `<script lang="ts">
  import {
    Field, FieldLabel, FieldDescription, FieldError, FieldControl,
  } from "@fractaldesign/negentropy-ui/field"
<\/script>

<Field name="username">
  <FieldLabel>Username</FieldLabel>
  <FieldControl autocomplete="username" required />
  <FieldDescription>This is your public name.</FieldDescription>
  <FieldError />
</Field>`
</script>

<DemoShow
  title="Basic"
  description="Press the label to focus the control. The required mark comes from data-required, with no extra markup."
  source={fieldBasicRaw}
  component={FieldBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/field`. Install
and import them from the npm package:

<CodeBlock code={installCode} lang="ts" />

`FieldControl` renders a native `<input>`, or any element through its `render`
snippet, and joins the field around it. A control of your own can join the same
way with `useFieldControl()`, also exported from this entry.

</Section>

<Section id="usage" title="Usage">

Put the label, the control, the description and the error inside one `Field`.
The label names the control; the description and any error that shows describe
it. Give the field a `name` and the control submits under it.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Validation"
  description="Submit empty or invalid to see errors in the page. The first invalid control takes focus, and errors clear as you correct the value."
  source={fieldValidationRaw}
  component={FieldValidation}
/>

<DemoShow
  title="Errors from your code"
  description="Pass invalid when a server or form library supplies the error. match with no value shows your own message; typing clears it."
  source={fieldServerErrorRaw}
  component={FieldServerError}
/>

<DemoShow
  title="Field set"
  description="FieldSet is a native fieldset: disabling it disables every control inside and leaves them out of the form. The legend names the group."
  source={fieldFieldSetRaw}
  component={FieldFieldSet}
/>

<DemoShow
  title="A control we don't ship"
  description="The render snippet swaps in a native select and keeps the field's name, label, description and validity."
  source={fieldSelectRaw}
  component={FieldSelect}
/>

<DemoShow
  title="Required and disabled"
  description="Every part of a field carries the same state attributes, so a label can turn red or dim with its control."
  source={fieldStatesRaw}
  component={FieldStates}
/>

</Section>

<Section id="variants" title="Variants">

Field has no visual variants of its own: it lays out and connects. Style from
the state attributes every part shares. `FieldLabel` already shows a danger
asterisk while `data-required` is present, and turns danger while
`data-invalid` is.

<PropsTable caption="State attributes on every field part" rows={stateAttributeRows} />

<PropsTable caption="Composition" rows={compositionRows} />

</Section>

<Section id="api" title="API reference">

A field has no change events. Read its state from the parts' data attributes,
or from the `render` and `children` snippets, which receive it. Every part
forwards all native attributes and both snippets.

<PropsTable caption="Field (root)" rows={rootRows} />

<PropsTable caption="FieldLabel" rows={fieldLabelRows} />

<PropsTable caption="FieldDescription" rows={fieldDescriptionRows} />

<PropsTable caption="FieldError" rows={fieldErrorRows} />

<PropsTable caption="FieldControl" rows={fieldControlRows} />

<PropsTable caption="FieldSet / FieldLegend / FieldGroup" rows={fieldSetRows} />

<PropsTable caption="State (snippets)" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- The label names the control with `aria-labelledby`, beside a native `<label for>` where the control can take one. Pressing the label of a text field focuses it.
- The description and any error that shows describe the control through `aria-describedby`; an invalid control has `aria-invalid`.
- Errors stay hidden until the form tries to submit, then update as the value changes. A form reset hides them again. A field marked `invalid` shows its error right away.
- Errors in the page replace the browser's validation bubble, and the first invalid control takes focus.
- `FieldSet` is a native `<fieldset>` and `FieldLegend` a native `<legend>`, so the group is named and disabled before scripts run. Keep the legend the first child.
- A `FieldDescription` right inside a set, outside any field, describes the set, so screen readers read it as focus enters the group.
- A checkbox, switch or radio group inside a field uses the field's label and description. Pressing the label toggles a checkbox or switch; each radio keeps a label of its own.
- Disabled controls are left out of submitted values; a read-only control still submits.

</Section>
