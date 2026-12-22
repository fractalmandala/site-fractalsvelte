<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import TooltipBasic from "../../demos/tooltip/basic.svelte"
  import tooltipBasicRaw from "../../demos/tooltip/basic.svelte?raw"
  import TooltipSides from "../../demos/tooltip/sides.svelte"
  import tooltipSidesRaw from "../../demos/tooltip/sides.svelte?raw"
  import TooltipCopy from "../../demos/tooltip/copy.svelte"
  import tooltipCopyRaw from "../../demos/tooltip/copy.svelte?raw"
  import TooltipShortcutDemo from "../../demos/tooltip/shortcut.svelte"
  import tooltipShortcutRaw from "../../demos/tooltip/shortcut.svelte?raw"
  import TooltipShared from "../../demos/tooltip/shared.svelte"
  import tooltipSharedRaw from "../../demos/tooltip/shared.svelte?raw"
  import {
    triggerToneRows,
    triggerSizeRows,
    typeRows,
    rootRows,
    triggerRows,
    contentRows,
    arrowRows,
    shortcutRows,
  } from "../data/tooltip"

  const installCode = `import {
  Tooltip, TooltipTrigger, TooltipContent, TooltipArrow, TooltipShortcut,
  createTooltipController,
} from "@fractaldesign/negentropy-ui/tooltip"`

  const usageCode = `<script lang="ts">
  import {
    Tooltip, TooltipTrigger, TooltipContent, TooltipArrow,
  } from "@fractaldesign/negentropy-ui/tooltip"
  import { Bookmark } from "@lucide/svelte"
<\/script>

<Tooltip>
  <TooltipTrigger tone="ghost" size="icon" aria-label="Bookmark">
    <Bookmark aria-hidden="true" />
  </TooltipTrigger>
  <TooltipContent side="top">
    <TooltipArrow />
    Bookmark
  </TooltipContent>
</Tooltip>`
</script>

<DemoShow
  title="Basic"
  description="Rest the pointer on the button, or Tab to it. The pointer can move onto the tooltip without closing it. Escape closes it and leaves focus on the trigger."
  source={tooltipBasicRaw}
  component={TooltipBasic}
/>

<Section id="installation" title="Installation">

Tooltip is part of Negentropy UI and wraps `@ui-sdk/svelte/tooltip`. Import the
parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The tooltip is always in the page, hidden while closed, so the trigger can
point at it, and only one is open at a time.

</Section>

<Section id="usage" title="Usage">

Put the trigger and content inside the root. By default the tooltip names a
trigger that has no name of its own, like an icon button, and describes any
other — so an icon-only trigger needs no `aria-label` when the tooltip is its
name. Set `type` to choose explicitly. The content is always mounted and hidden
while closed, so don't set `display` on it yourself.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Sides"
  description="side picks the edge and it flips when there isn't room. The arrow follows the side the tooltip landed on and points at the middle of the trigger."
  source={tooltipSidesRaw}
  component={TooltipSides}
/>

<DemoShow
  title="Copy feedback"
  description="closeOnPress=false keeps it open through the press so it can turn into Copied. onOpenChangeComplete resets the label once it closes."
  source={tooltipCopyRaw}
  component={TooltipCopy}
/>

<DemoShow
  title="Shortcut hint"
  description="shortcut is a hint about what the trigger does: it sets aria-keyshortcuts and TooltipShortcut renders the keys. It doesn't bind them — the trigger's own handler does."
  source={tooltipShortcutRaw}
  component={TooltipShortcutDemo}
/>

<DemoShow
  title="Shared toolbar"
  description="One controller, many triggers. Each passes a payload and the content reads it from state. Moving along the toolbar opens the next tooltip at once, with no delay and no animation."
  source={tooltipSharedRaw}
  component={TooltipShared}
/>

</Section>

<Section id="variants" title="Variants">

Trigger takes tone and size, and the root chooses whether the tip names or
describes its trigger.

<PropsTable caption="TooltipTrigger tone" rows={triggerToneRows} />

<PropsTable caption="TooltipTrigger size" rows={triggerSizeRows} />

<PropsTable caption="Tooltip type" rows={typeRows} />

State attributes on the content: `data-open`, `data-closed`, `data-side`,
`data-align`, `data-instant`, `data-starting-style`, `data-ending-style`. The
trigger has no state attributes of its own, since it is often another
component's trigger too. CSS variables: `--anchor-width`, `--anchor-height`,
`--available-width`, `--available-height`, `--transform-origin`,
`--arrow-offset`. The wrapper already caps the width at
`min(16rem, var(--available-width))`, scales from `--transform-origin`, skips
the transition on `data-instant`, and fades instead of scaling under reduced
motion.

</Section>

<Section id="api" title="API reference">

The root owns the hover timing and the shared open state; the parts forward the
rest to the ui-sdk Tooltip.

<PropsTable caption="Tooltip (root)" rows={rootRows} />

<PropsTable caption="TooltipTrigger" rows={triggerRows} />

<PropsTable caption="TooltipContent" rows={contentRows} />

<PropsTable caption="TooltipArrow" rows={arrowRows} />

<PropsTable caption="TooltipShortcut" rows={shortcutRows} />

`createTooltipController<Payload>()` exposes `isOpen()`, `setOpen()`, `open()`,
`close()`, `toggle()`, `getPayload()` and `focus()`. On an open tooltip,
`open({ payload })` replaces the payload, like another trigger taking it over.

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA tooltip pattern: the trigger is named or described by the tooltip through `aria-labelledby` or `aria-describedby`. It opens on hover and on keyboard focus, and stays open while the pointer moves onto it.
- **Tab** onto the trigger opens it at once; focus leaving closes it. A click that focuses the trigger doesn't also open it from focus.
- **Escape** closes it and leaves focus on the trigger, without closing a dialog or menu around it.
- **Enter** and **Space** press the trigger and close the tooltip; on a `toggleable` trigger they open and close it, and the text is announced when a press opens it.
- Only one tooltip is open at a time. Once the pointer has been away a while, the delay applies again.
- A tooltip never takes focus, so it must not hold the only copy of essential information — put that in the page or in a popover.
- Browsers send hover events to a disabled button, but an `aria-disabled` trigger shows its tooltip on hover and focus and ignores presses, so it can explain why it's unavailable.
- When several triggers share one tooltip, only the trigger that opened it is described — give each one its own `aria-label`.
- On a popover trigger, hovering shows the tooltip and pressing opens the popover; Escape closes the tooltip and leaves the popover open.
- `TooltipArrow` is decorative and needs no name. The wrapper fades instead of scaling under reduced motion.

</Section>
