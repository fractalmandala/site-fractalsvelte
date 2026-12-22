<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import AccordionBasic from "../../demos/accordion/basic.svelte"
  import accordionBasicRaw from "../../demos/accordion/basic.svelte?raw"
  import AccordionMultiple from "../../demos/accordion/multiple.svelte"
  import accordionMultipleRaw from "../../demos/accordion/multiple.svelte?raw"
  import AccordionControlled from "../../demos/accordion/controlled.svelte"
  import accordionControlledRaw from "../../demos/accordion/controlled.svelte?raw"
  import AccordionCards from "../../demos/accordion/cards.svelte"
  import accordionCardsRaw from "../../demos/accordion/cards.svelte?raw"
  import AccordionDisabled from "../../demos/accordion/disabled.svelte"
  import accordionDisabledRaw from "../../demos/accordion/disabled.svelte?raw"
  import AccordionAlwaysOneOpen from "../../demos/accordion/always-one-open.svelte"
  import accordionAlwaysOneOpenRaw from "../../demos/accordion/always-one-open.svelte?raw"
  import {
    variantRows,
    expansionRows,
    rootRows,
    itemRows,
    headerRows,
    triggerRows,
    panelRows,
    stateRows,
  } from "../data/accordion"

  const installCode = `import {
  Accordion, AccordionItem, AccordionHeader, AccordionTrigger, AccordionPanel,
} from "@fractaldesign/negentropy-ui/accordion"`

  const usageCode = `<script lang="ts">
  import {
    Accordion, AccordionItem, AccordionHeader, AccordionTrigger, AccordionPanel,
  } from "@fractaldesign/negentropy-ui/accordion"
  import { ChevronDown } from "@lucide/svelte"
<\/script>

<Accordion defaultValue={["shipping"]}>
  <AccordionItem value="shipping">
    <AccordionHeader>
      <AccordionTrigger>
        What are your shipping options?
        <ChevronDown aria-hidden="true" />
      </AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      <div class="pb-3">Standard, express and overnight. Orders over $50 ship free.</div>
    </AccordionPanel>
  </AccordionItem>
  <AccordionItem value="returns">
    <AccordionHeader>
      <AccordionTrigger>
        What is your return policy?
        <ChevronDown aria-hidden="true" />
      </AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      <div class="pb-3">Return any unused item within 30 days for a full refund.</div>
    </AccordionPanel>
  </AccordionItem>
</Accordion>`
</script>

<DemoShow
  title="Basic"
  description="One item open at a time. Press a heading, or focus it and press Enter or Space."
  source={accordionBasicRaw}
  component={AccordionBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/accordion`.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Give every item a unique `value`, put its trigger inside a heading, then add the
panel it opens. The accordion's value is always an array of open item values,
even when only one can be open.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Multiple"
  description="multiple lets several items stay open at once; each closes independently."
  source={accordionMultipleRaw}
  component={AccordionMultiple}
/>

<DemoShow
  title="Controlled"
  description="bind:value owns the open items, so a button elsewhere can open one."
  source={accordionControlledRaw}
  component={AccordionControlled}
/>

<DemoShow
  title="Cards"
  description="variant='cards' gives each item its own bordered surface."
  source={accordionCardsRaw}
  component={AccordionCards}
/>

<DemoShow
  title="Disabled"
  description="A disabled item stays focusable so people can discover it, but never opens."
  source={accordionDisabledRaw}
  component={AccordionDisabled}
/>

<DemoShow
  title="Always one open"
  description="collapsible={false} keeps one panel open; pressing it again does nothing."
  source={accordionAlwaysOneOpenRaw}
  component={AccordionAlwaysOneOpen}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="Accordion variant" rows={variantRows} />

<PropsTable caption="Expansion mode" rows={expansionRows} />

State attributes for styling: `data-open`, `data-closed`, `data-disabled`, and
on the panel `data-starting-style` / `data-ending-style`. The wrapper turns the
trigger's chevron from `data-open` and animates the panel's
`--accordion-panel-height`.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Accordion (root)" rows={rootRows} />

<PropsTable caption="AccordionItem" rows={itemRows} />

<PropsTable caption="AccordionHeader" rows={headerRows} />

<PropsTable caption="AccordionTrigger" rows={triggerRows} />

<PropsTable caption="AccordionPanel" rows={panelRows} />

<PropsTable caption="State (snippets)" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA accordion pattern: each trigger is a `<button>` inside a heading, with `aria-expanded` and `aria-controls` pointing at its panel.
- Each panel is a `role="region"` labelled by its trigger via `aria-labelledby`, so open panels are listed as landmarks. Keep the number of items modest with `multiple`.
- **Tab** moves through every trigger in order, disabled ones included, then into an open panel.
- **Enter** and **Space** toggle the focused trigger's panel.
- Arrow keys, Home and End do nothing: the APG removed them from this pattern, and a screen reader's heading navigation already reaches each trigger.
- Use a heading level that fits the document. `AccordionHeader` renders an `h3`; swap it with a `render` snippet for nested accordions.
- Disabled triggers stay focusable and report `aria-disabled`. With `collapsible={false}` the open trigger reports it too.
- Closing a panel that holds focus moves focus back to its trigger.

</Section>
