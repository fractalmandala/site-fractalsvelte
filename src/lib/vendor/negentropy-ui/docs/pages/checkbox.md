<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import CheckboxBasic from "../../demos/checkbox/basic.svelte"
  import checkboxBasicRaw from "../../demos/checkbox/basic.svelte?raw"
  import CheckboxControlled from "../../demos/checkbox/controlled.svelte"
  import checkboxControlledRaw from "../../demos/checkbox/controlled.svelte?raw"
  import CheckboxGroupDemo from "../../demos/checkbox/group.svelte"
  import checkboxGroupRaw from "../../demos/checkbox/group.svelte?raw"
  import CheckboxSizes from "../../demos/checkbox/sizes.svelte"
  import checkboxSizesRaw from "../../demos/checkbox/sizes.svelte?raw"
  import CheckboxStates from "../../demos/checkbox/states.svelte"
  import checkboxStatesRaw from "../../demos/checkbox/states.svelte?raw"
  import CheckboxForm from "../../demos/checkbox/form.svelte"
  import checkboxFormRaw from "../../demos/checkbox/form.svelte?raw"
  import { sizeRows, stateAttrRows, negentropyRows, sdkRows, indicatorRows, groupRows, stateRows } from "../data/checkbox"

  const installCode = `import { Checkbox, CheckboxIndicator, CheckboxGroup } from "@fractaldesign/negentropy-ui/checkbox"`

  const usageCode = `<script lang="ts">
  import { Checkbox, CheckboxIndicator } from "@fractaldesign/negentropy-ui/checkbox"
  import { Check } from "@lucide/svelte"
<\/script>

<label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
  <Checkbox>
    <CheckboxIndicator>
      <Check aria-hidden="true" />
    </CheckboxIndicator>
  </Checkbox>
  Accept terms and conditions
</label>`
</script>

<DemoShow
  title="Basic"
  description="Click the box or its label, or focus it and press Space."
  source={checkboxBasicRaw}
  component={CheckboxBasic}
/>

<Section id="installation" title="Installation">

Checkbox is part of Negentropy UI and wraps `@ui-sdk/svelte/checkbox`. Install and
import the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The behavior comes from `@ui-sdk/core`, installed alongside `@ui-sdk/svelte`.
Controllers are re-exported too: `createCheckboxController` and
`createCheckboxGroupController`.

</Section>

<Section id="usage" title="Usage">

Wrap the checkbox and its text in a `<label>` so clicking the text toggles it.
`CheckboxIndicator` renders only while the checkbox is checked or indeterminate, so
put the check icon inside it.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled"
  description="bind:checked owns the value, so a button elsewhere can change it."
  source={checkboxControlledRaw}
  component={CheckboxControlled}
/>

<DemoShow
  title="Group with select all"
  description="CheckboxGroup keeps one list of values. A parent checkbox checks them all and shows mixed when only some are checked."
  source={checkboxGroupRaw}
  component={CheckboxGroupDemo}
/>

<DemoShow
  title="Sizes"
  description="size='sm' | 'md' | 'lg' scales the box and its icon together."
  source={checkboxSizesRaw}
  component={CheckboxSizes}
/>

<DemoShow
  title="Disabled, read-only and indeterminate"
  description="Disabled leaves the tab order; read-only stays focusable and submits; indeterminate reports aria-checked='mixed'."
  source={checkboxStatesRaw}
  component={CheckboxStates}
/>

<DemoShow
  title="In a form"
  description="name and value submit when checked; required blocks submission; Reset restores defaultChecked."
  source={checkboxFormRaw}
  component={CheckboxForm}
/>

</Section>

<Section id="variants" title="Variants">

Checkbox has one visual axis, `size`. Its state is exposed as data attributes, so
you can restyle any state without new props.

<PropsTable caption="size" rows={sizeRows} />

<PropsTable caption="State attributes (Checkbox and CheckboxIndicator)" rows={stateAttrRows} />

</Section>

<Section id="api" title="API reference">

Every part forwards native HTML attributes plus its `render` and `children`
snippets, which receive the part's state.

<PropsTable caption="Checkbox — Negentropy props" rows={negentropyRows} />

<PropsTable caption="Checkbox — ui-sdk options" rows={sdkRows} />

<PropsTable caption="CheckboxIndicator" rows={indicatorRows} />

<PropsTable caption="CheckboxGroup" rows={groupRows} />

<PropsTable caption="State (snippets)" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA checkbox pattern: a button with `role="checkbox"` and `aria-checked`, plus a hidden native checkbox that takes part in forms.
- **Tab** moves to the next checkbox; **Space** checks or unchecks it, or checks a mixed one; **Enter** submits its form and never toggles it.
- Clicking the checkbox or its label toggles it once. Wrap both in a `<label>`, or give an icon-only checkbox an `aria-label`.
- An indeterminate checkbox reports `aria-checked="mixed"` and `data-indeterminate`. Only your code puts it back into the mixed state; a press checks it.
- A group's parent follows the mixed-checkbox example: it points at its children with `aria-controls` and submits nothing itself.
- Name a group with `aria-label` or `aria-labelledby`. A disabled `<fieldset>` disables the checkboxes inside it.
- Read-only checkboxes stay in the tab order and still submit, so a setting managed elsewhere remains readable.

</Section>
