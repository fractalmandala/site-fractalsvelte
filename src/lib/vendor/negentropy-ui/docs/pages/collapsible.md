<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import CollapsibleBasic from "../../demos/collapsible/basic.svelte"
  import collapsibleBasicRaw from "../../demos/collapsible/basic.svelte?raw"
  import CollapsibleCard from "../../demos/collapsible/card.svelte"
  import collapsibleCardRaw from "../../demos/collapsible/card.svelte?raw"
  import CollapsibleControlled from "../../demos/collapsible/controlled.svelte"
  import collapsibleControlledRaw from "../../demos/collapsible/controlled.svelte?raw"
  import CollapsibleDisabled from "../../demos/collapsible/disabled.svelte"
  import collapsibleDisabledRaw from "../../demos/collapsible/disabled.svelte?raw"
  import CollapsibleKeepMounted from "../../demos/collapsible/keep-mounted.svelte"
  import collapsibleKeepMountedRaw from "../../demos/collapsible/keep-mounted.svelte?raw"
  import { variantRows, mountingRows, rootRows, triggerRows, panelRows, stateRows, controllerRows } from "../data/collapsible"

  const installCode = `import {
  Collapsible, CollapsibleTrigger, CollapsiblePanel,
} from "@fractaldesign/negentropy-ui/collapsible"`

  const usageCode = `<script lang="ts">
  import {
    Collapsible, CollapsibleTrigger, CollapsiblePanel,
  } from "@fractaldesign/negentropy-ui/collapsible"
  import { ChevronDown } from "@lucide/svelte"
<\/script>

<Collapsible>
  <CollapsibleTrigger>
    Order #4189
    <ChevronDown aria-hidden="true" />
  </CollapsibleTrigger>
  <CollapsiblePanel>
    <div class="pb-1">2 × Linen shirt, 1 × Canvas tote. Total $84.00.</div>
  </CollapsiblePanel>
</Collapsible>`
</script>

<DemoShow
  title="Basic"
  description="Press the trigger, or focus it and press Enter or Space. The panel animates its height."
  source={collapsibleBasicRaw}
  component={CollapsibleBasic}
/>

<Section id="installation" title="Installation">

Collapsible is part of Negentropy UI and wraps `@ui-sdk/svelte/collapsible`.
Install and import its parts from the npm package. For a set of panels, use
Accordion instead.

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

The root and panel render divs and the trigger renders a native button. Put
other content around them, like a heading or a summary that always shows.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Card"
  description="variant='card' wraps the disclosure in a bordered surface and stretches the trigger."
  source={collapsibleCardRaw}
  component={CollapsibleCard}
/>

<DemoShow
  title="Controlled"
  description="bind:open owns the state; a controller toggles it from a button outside, and Done closes it."
  source={collapsibleControlledRaw}
  component={CollapsibleControlled}
/>

<DemoShow
  title="Disabled"
  description="The trigger stays in the tab order and reports aria-disabled, but never opens."
  source={collapsibleDisabledRaw}
  component={CollapsibleDisabled}
/>

<DemoShow
  title="Keep mounted"
  description="keepMounted keeps the closed panel in the page, hidden, so a draft survives closing. Type, close, reopen."
  source={collapsibleKeepMountedRaw}
  component={CollapsibleKeepMounted}
/>

</Section>

<Section id="variants" title="Variants">

Choose `variant` for the surface and the panel props for how a closed panel
mounts.

<PropsTable caption="Collapsible variant" rows={variantRows} />

<PropsTable caption="Panel mounting" rows={mountingRows} />

State attributes: `data-open`, `data-closed`, `data-disabled`, and on the panel
`data-starting-style` / `data-ending-style`. The wrapper animates
`--collapsible-panel-height` and turns the chevron from `data-open`.

</Section>

<Section id="api" title="API reference">

Each part forwards every native attribute plus the props and state below.

<PropsTable caption="Collapsible (root)" rows={rootRows} />

<PropsTable caption="CollapsibleTrigger" rows={triggerRows} />

<PropsTable caption="CollapsiblePanel" rows={panelRows} />

<PropsTable caption="State (snippets)" rows={stateRows} />

<PropsTable caption="CollapsibleController" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA disclosure pattern: the trigger is a native button with `aria-expanded`, and `aria-controls` pointing at the panel while it is mounted.
- **Enter** and **Space** open or close the panel; focus stays on the trigger.
- **Tab** moves from the trigger into an open panel, and skips a closed one.
- Closing a panel while focus is inside it moves focus back to the trigger.
- A disabled trigger stays focusable and reports `aria-disabled="true"`. A disabled `<fieldset>` around the collapsible disables it too.
- Give the trigger a clear text label. If it is icon-only, add `aria-label`.
- With `hiddenUntilFound`, Svelte writes `hidden="until-found"` on the server, so the closed panel is findable before hydration.

</Section>
