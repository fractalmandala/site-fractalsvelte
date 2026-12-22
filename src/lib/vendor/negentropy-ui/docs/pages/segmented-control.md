<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import SegmentedControlBasic from "../../demos/segmented-control/basic.svelte"
  import segmentedControlBasicRaw from "../../demos/segmented-control/basic.svelte?raw"
  import SegmentedControlControlled from "../../demos/segmented-control/controlled.svelte"
  import segmentedControlControlledRaw from "../../demos/segmented-control/controlled.svelte?raw"
  import SegmentedControlSizes from "../../demos/segmented-control/sizes.svelte"
  import segmentedControlSizesRaw from "../../demos/segmented-control/sizes.svelte?raw"
  import SegmentedControlVertical from "../../demos/segmented-control/vertical.svelte"
  import segmentedControlVerticalRaw from "../../demos/segmented-control/vertical.svelte?raw"
  import SegmentedControlDisabled from "../../demos/segmented-control/disabled.svelte"
  import segmentedControlDisabledRaw from "../../demos/segmented-control/disabled.svelte?raw"
  import SegmentedControlInForm from "../../demos/segmented-control/in-form.svelte"
  import segmentedControlInFormRaw from "../../demos/segmented-control/in-form.svelte?raw"
  import {
    sizeRows,
    orientationRows,
    indicatorVariableRows,
    rootRows,
    itemRows,
    indicatorRows,
    controllerRows,
  } from "../data/segmented-control"

  const installCode = `import {
  SegmentedControl, SegmentedControlItem, SegmentedControlIndicator,
} from "@fractaldesign/negentropy-ui/segmented-control"`

  const usageCode = `<script lang="ts">
  import { List, LayoutGrid, SquareKanban } from "@lucide/svelte"
  import {
    SegmentedControl, SegmentedControlItem, SegmentedControlIndicator,
  } from "@fractaldesign/negentropy-ui/segmented-control"
<\/script>

<SegmentedControl aria-label="View" defaultValue="list">
  <SegmentedControlIndicator />
  <SegmentedControlItem value="list"><List aria-hidden="true" /> List</SegmentedControlItem>
  <SegmentedControlItem value="grid"><LayoutGrid aria-hidden="true" /> Grid</SegmentedControlItem>
  <SegmentedControlItem value="board"><SquareKanban aria-hidden="true" /> Board</SegmentedControlItem>
</SegmentedControl>`
</script>

<DemoShow
  title="Basic"
  description="Choose Grid, then use the arrow keys to move between views."
  source={segmentedControlBasicRaw}
  component={SegmentedControlBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap
`@ui-sdk/svelte/segmented-control`.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Give each item a `value` and put one `SegmentedControlIndicator` inside the
control, before the items. Name the control with `aria-label`. Without
`defaultValue` nothing starts checked and Tab enters on the first enabled item.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled"
  description="bind:value keeps the value in the parent; a controller checks an item from anywhere."
  source={segmentedControlControlledRaw}
  component={SegmentedControlControlled}
/>

<DemoShow
  title="Sizes"
  description="size sets the item height, padding and text size; the indicator measures the checked item."
  source={segmentedControlSizesRaw}
  component={SegmentedControlSizes}
/>

<DemoShow
  title="Vertical"
  description="orientation='vertical' stacks the items; arrow keys on both axes still move between them."
  source={segmentedControlVerticalRaw}
  component={SegmentedControlVertical}
/>

<DemoShow
  title="Disabled"
  description="A disabled control submits nothing. A disabled item is skipped by the arrow keys and cannot be focused."
  source={segmentedControlDisabledRaw}
  component={SegmentedControlDisabled}
/>

<DemoShow
  title="In a form"
  description="Each item renders a hidden native radio. name submits the checked value, required blocks submission until there is a choice, and Reset returns to defaultValue."
  source={segmentedControlInFormRaw}
  component={SegmentedControlInForm}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="SegmentedControl size" rows={sizeRows} />

<PropsTable caption="SegmentedControl orientation" rows={orientationRows} />

State attributes for styling: `data-checked` and `data-unchecked` on items,
`data-disabled`, `data-readonly` and `data-required` on the control and its
items, and `data-orientation` on the control and the indicator. `readOnly` keeps
items focusable and the value submitted while arrow keys move focus without
checking anything.

<PropsTable
  caption="Indicator CSS variables (measured from the checked item)"
  rows={indicatorVariableRows}
/>

</Section>

<Section id="api" title="API reference">

<PropsTable caption="SegmentedControl (root)" rows={rootRows} />

<PropsTable caption="SegmentedControlItem" rows={itemRows} />

<PropsTable caption="SegmentedControlIndicator" rows={indicatorRows} />

<PropsTable caption="SegmentedControlController" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA radio group pattern: each item is a button with `role="radio"` and `aria-checked`, plus a hidden native radio that takes part in forms. The indicator is `role="presentation"`, so screen readers skip it.
- **Tab** moves into the control onto the checked item, or the first enabled one, and the next Tab leaves it — one tab stop for the whole group.
- **Arrow keys** on both axes move to the next or previous item and check it, skipping disabled ones and wrapping unless `loop={false}`.
- **Space** checks the focused item; **Enter** submits its form.
- Name the control with `aria-label`, or put it in a field whose label names it. Each item's text is its accessible name.
- A disabled control or a disabled `<fieldset>` around it disables every item, and nothing submits.

</Section>
