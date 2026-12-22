<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import SeparatorBasic from "../../demos/separator/basic.svelte"
  import separatorBasicRaw from "../../demos/separator/basic.svelte?raw"
  import SeparatorVertical from "../../demos/separator/vertical.svelte"
  import separatorVerticalRaw from "../../demos/separator/vertical.svelte?raw"
  import SeparatorStackedContent from "../../demos/separator/stacked-content.svelte"
  import separatorStackedContentRaw from "../../demos/separator/stacked-content.svelte?raw"
  import SeparatorDecorative from "../../demos/separator/decorative.svelte"
  import separatorDecorativeRaw from "../../demos/separator/decorative.svelte?raw"
  import SeparatorDashed from "../../demos/separator/dashed.svelte"
  import separatorDashedRaw from "../../demos/separator/dashed.svelte?raw"
  import SeparatorRows from "../../demos/separator/rows.svelte"
  import separatorRowsRaw from "../../demos/separator/rows.svelte?raw"
  import { variantRows, orientationRows, semanticsRows, separatorRows, stateRows } from "../data/separator"

  const installCode = `import { Separator } from "@fractaldesign/negentropy-ui/separator"`

  const usageCode = `<script lang="ts">
  import { Separator } from "@fractaldesign/negentropy-ui/separator"
<\/script>

<div class="space-y-3">
  <div>
    <h3 class="text-sm font-semibold text-fg">Hollis Grant</h3>
    <p class="text-sm text-muted">hollis@example.com</p>
  </div>
  <Separator />
  <p class="text-sm text-muted">
    Designs the billing and onboarding flows, and reviews every new pricing page.
  </p>
</div>`
</script>

<DemoShow
  title="Basic"
  description="A horizontal line between a profile's header and its bio. A screen reader announces it."
  source={separatorBasicRaw}
  component={SeparatorBasic}
/>

<Section id="installation" title="Installation">

Separator is part of Negentropy UI and wraps `@ui-sdk/svelte/separator`. Install
and import it from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Put a separator between two groups of content a reader should take as separate.
A horizontal separator takes the full width of its container; a vertical one
stretches to its row's height.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Vertical"
  description="orientation='vertical' divides items in a row and takes the row's height."
  source={separatorVerticalRaw}
  component={SeparatorVertical}
/>

<DemoShow
  title="Stacked content"
  description="A vertical separator stretches to the tallest item, so it spans a number and its label."
  source={separatorStackedContentRaw}
  component={SeparatorStackedContent}
/>

<DemoShow
  title="Decorative"
  description="decorative hides the lines from assistive technology: the word 'or' already says the two ways are separate."
  source={separatorDecorativeRaw}
  component={SeparatorDecorative}
/>

<DemoShow
  title="Dashed"
  description="variant='dashed' draws a dashed rule instead of a filled one, in either orientation."
  source={separatorDashedRaw}
  component={SeparatorDashed}
/>

<DemoShow
  title="Rows"
  description="A separator between each pair of rows divides a list of details."
  source={separatorRowsRaw}
  component={SeparatorRows}
/>

</Section>

<Section id="variants" title="Variants">

Combine `variant` and `orientation`; `decorative` changes only the semantics.

<PropsTable caption="Separator variant" rows={variantRows} />

<PropsTable caption="orientation" rows={orientationRows} />

<PropsTable caption="Semantics" rows={semanticsRows} />

The only state attribute is `data-orientation` (`horizontal` or `vertical`),
which the wrapper styles from. A decorative separator keeps it for styling but
drops `aria-orientation`.

</Section>

<Section id="api" title="API reference">

Separator forwards every native attribute plus the props and state below.

<PropsTable caption="Separator" rows={separatorRows} />

<PropsTable caption="State (snippets)" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA separator role: a meaningful divider is announced as `role="separator"` with its `aria-orientation`.
- A separator never takes focus, so **Tab** moves past it. There are no keyboard interactions.
- Set `decorative` only when the surrounding content already conveys the division, such as an "or" between two sign-in options. It then gets `role="none"` and no `aria-orientation`.
- Leave `decorative` off when the separator divides content a screen reader should hear as separate, like groups of menu items or rows of details.
- A vertical separator needs a row with a height to stretch into; give its container `flex items-center` or a fixed height.

</Section>
