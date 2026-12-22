<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import LabelBasic from "../../demos/label/basic.svelte"
  import labelBasicRaw from "../../demos/label/basic.svelte?raw"
  import LabelWrap from "../../demos/label/wrap.svelte"
  import labelWrapRaw from "../../demos/label/wrap.svelte?raw"
  import LabelGroup from "../../demos/label/group.svelte"
  import labelGroupRaw from "../../demos/label/group.svelte?raw"
  import LabelRange from "../../demos/label/range.svelte"
  import labelRangeRaw from "../../demos/label/range.svelte?raw"
  import LabelDisabled from "../../demos/label/disabled.svelte"
  import labelDisabledRaw from "../../demos/label/disabled.svelte?raw"
  import LabelRender from "../../demos/label/render.svelte"
  import labelRenderRaw from "../../demos/label/render.svelte?raw"
  import {
    connectionRows,
    pressRows,
    labelNegentropyRows,
    labelSdkRows,
    stylingRows,
  } from "../data/label"

  const installCode = `import { Label } from "@fractaldesign/negentropy-ui/label"`

  const usageCode = `<script lang="ts">
  import { Label } from "@fractaldesign/negentropy-ui/label"

  const inputClass =
    "h-9 w-full rounded-md border border-line bg-surface px-3 text-sm text-fg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
<\/script>

<div class="flex w-full max-w-xs flex-col gap-2">
  <Label for="display-name">Display name</Label>
  <input id="display-name" type="text" autocomplete="name" class={inputClass} />
</div>`
</script>

<DemoShow
  title="Pointing at a control"
  description="Press the label to focus the input. A native label reaches an input on its own."
  source={labelBasicRaw}
  component={LabelBasic}
/>

<Section id="installation" title="Installation">

Label is part of Negentropy UI and wraps `@ui-sdk/svelte/label`. Install and
import it from the npm package:

<CodeBlock code={installCode} lang="ts" />

Inside a [Field](/negentropy-ui/field), use `FieldLabel` instead: it also ties
the field's description and errors to the control. The ui-sdk label primitive
is marked experimental upstream; its behavior is covered by the tests listed
under Accessibility.

</Section>

<Section id="usage" title="Usage">

Point `for` at the control's `id`, or wrap the control and skip the id. Label
renders a native `<label>`: when the browser can reach the control on its own
it does, and for anything else the control takes the label as its name and a
press activates it.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Wrapping a control"
  description="Put the control inside the label and you need no id. Pressing anywhere on the text toggles the checkbox, and a double click doesn't select the text."
  source={labelWrapRaw}
  component={LabelWrap}
/>

<DemoShow
  title="Naming a group"
  description="A radiogroup isn't labelable, so a native label can't name it. Label writes aria-labelledby onto the group; each radio keeps a label of its own."
  source={labelGroupRaw}
  component={LabelGroup}
/>

<DemoShow
  title="A range control"
  description="Press Volume to focus the thumb, then use the arrow keys. The control reads as Volume."
  source={labelRangeRaw}
  component={LabelRange}
/>

<DemoShow
  title="A disabled control"
  description="A press on the label of a disabled control does nothing and moves no focus."
  source={labelDisabledRaw}
  component={LabelDisabled}
/>

<DemoShow
  title="Another element"
  description="The render snippet swaps in a span. A label that isn't a label still names its control and reaches it on a press."
  source={labelRenderRaw}
  component={LabelRender}
/>

</Section>

<Section id="variants" title="Variants">

Label has one visual shape and no variant props: it is inline-flex, medium
weight, with a gap for a control it wraps. Override it with `class`, which
wins. Its only state attribute is `data-slot="label"`; a disabled control is
styled on the control, not the label.

<PropsTable caption="Ways to connect a label" rows={connectionRows} />

<PropsTable caption="What a press does" rows={pressRows} />

</Section>

<Section id="api" title="API reference">

Label forwards every native label attribute, plus the `render` and `children`
snippets. It has no state of its own, so the snippets receive an empty state
object.

<PropsTable caption="Label — Negentropy props" rows={labelNegentropyRows} />

<PropsTable caption="Label — ui-sdk options and attributes" rows={labelSdkRows} />

<PropsTable caption="Styling hooks" rows={stylingRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- A native `<label>` names the element its `for` points at only when that element is labelable, like an input or a button. Label names any other control through `aria-labelledby`.
- A control with an `aria-label` or an `aria-labelledby` of its own keeps that name; the author's name wins.
- A press does what a native label's does: it checks a checkbox, a switch or a radio, focuses a group's checked radio, and focuses anything else. A press on a disabled control does nothing.
- A label names a control that renders after it, so order in the markup doesn't matter.
- A double click on a label doesn't select its text.
- Give every control a visible label. Inside a field, `FieldLabel` also connects the description and errors.

</Section>
