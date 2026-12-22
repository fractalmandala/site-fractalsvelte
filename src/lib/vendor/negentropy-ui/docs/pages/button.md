<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ButtonBasic from "../../demos/button/basic.svelte"
  import buttonBasicRaw from "../../demos/button/basic.svelte?raw"
  import ButtonTones from "../../demos/button/tones.svelte"
  import buttonTonesRaw from "../../demos/button/tones.svelte?raw"
  import ButtonSizes from "../../demos/button/sizes.svelte"
  import buttonSizesRaw from "../../demos/button/sizes.svelte?raw"
  import ButtonPending from "../../demos/button/pending.svelte"
  import buttonPendingRaw from "../../demos/button/pending.svelte?raw"
  import ButtonDisabled from "../../demos/button/disabled.svelte"
  import buttonDisabledRaw from "../../demos/button/disabled.svelte?raw"
  import ButtonLink from "../../demos/button/link.svelte"
  import buttonLinkRaw from "../../demos/button/link.svelte?raw"
  import { toneRows, sizeRows, negentropyRows, sdkRows, stateRows } from "../data/button"

  const installCode = `import { Button } from "@fractaldesign/negentropy-ui/button"`

  const usageCode = `<script lang="ts">
  import { Button } from "@fractaldesign/negentropy-ui/button"
<\/script>

<Button onclick={() => save()}>Save</Button>`
</script>

<DemoShow
  title="Basic"
  description="Click, or focus and press Enter or Space."
  source={buttonBasicRaw}
  component={ButtonBasic}
/>

<Section id="installation" title="Installation">

Button is part of Negentropy UI and wraps `@ui-sdk/svelte/button`. Install and
import it from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Use `onclick` to run an action. Button renders a native `<button>` with
`type="button"` by default.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Tones"
  description="Five visual tones for different emphasis."
  source={buttonTonesRaw}
  component={ButtonTones}
/>

<DemoShow
  title="Sizes"
  description="Three sizes plus a square icon button."
  source={buttonSizesRaw}
  component={ButtonSizes}
/>

<DemoShow
  title="Pending"
  description="Return a Promise from onclick. The button stays busy, keeps focus and ignores presses until it settles."
  source={buttonPendingRaw}
  component={ButtonPending}
/>

<DemoShow
  title="Disabled"
  description="Native disabled, or focusable-when-disabled with aria-disabled."
  source={buttonDisabledRaw}
  component={ButtonDisabled}
/>

<DemoShow
  title="As a link"
  description="The render snippet swaps in an anchor and keeps link semantics."
  source={buttonLinkRaw}
  component={ButtonLink}
/>

</Section>

<Section id="variants" title="Variants">

Combine `tone` and `size`. State is exposed as `data-pending` and
`data-disabled` for styling.

<PropsTable caption="tone" rows={toneRows} />

<PropsTable caption="size" rows={sizeRows} />

</Section>

<Section id="api" title="API reference">

Button forwards every native button attribute and the ui-sdk options below. Its
`render` and `children` snippets receive the button state.

<PropsTable caption="Button — Negentropy props" rows={negentropyRows} />

<PropsTable caption="Button — ui-sdk options" rows={sdkRows} />

<PropsTable caption="Button — state (snippets)" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Give the button a clear text label. For an icon-only button, add `aria-label`.
- Native buttons respond to **Enter** and **Space**; a button rendered as a link responds to **Enter**.
- While pending it sets `aria-busy` and `aria-disabled`, keeps focus, and after a second announces `pendingAnnouncement` through a polite live region.
- Keep the label and change only the visual while pending (use `data-show="idle|pending"`); renaming a focused button is not reliably announced.
- A disabled `<fieldset>` around the button disables it too.

</Section>
