<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import HoverCardBasic from "../../demos/hover-card/basic.svelte"
  import hoverCardBasicRaw from "../../demos/hover-card/basic.svelte?raw"
  import HoverCardArrowDemo from "../../demos/hover-card/arrow.svelte"
  import hoverCardArrowRaw from "../../demos/hover-card/arrow.svelte?raw"
  import HoverCardPlacement from "../../demos/hover-card/placement.svelte"
  import hoverCardPlacementRaw from "../../demos/hover-card/placement.svelte?raw"
  import HoverCardShared from "../../demos/hover-card/shared.svelte"
  import hoverCardSharedRaw from "../../demos/hover-card/shared.svelte?raw"
  import HoverCardControlled from "../../demos/hover-card/controlled.svelte"
  import hoverCardControlledRaw from "../../demos/hover-card/controlled.svelte?raw"
  import {
    sideRows,
    alignRows,
    rootRows,
    triggerRows,
    contentRows,
    arrowRows,
    controllerRows,
    stateRows,
  } from "../data/hover-card"

  const installCode = `import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  HoverCardArrow,
  createHoverCardController,
} from "@fractaldesign/negentropy-ui/hover-card"`

  const usageCode = `<script lang="ts">
  import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
  } from "@fractaldesign/negentropy-ui/hover-card"
<\/script>

<HoverCard>
  <HoverCardTrigger href="https://example.com/ada">@ada</HoverCardTrigger>
  <HoverCardContent>
    <p class="font-semibold text-fg">Ada Lovelace</p>
    <p class="text-muted">Writes about algorithms, engines and the notes in between.</p>
  </HoverCardContent>
</HoverCard>`
</script>

<DemoShow
  title="Basic"
  description="Rest the pointer on the link, or Tab to it and wait. Enter still follows the link."
  source={hoverCardBasicRaw}
  component={HoverCardBasic}
/>

<Section id="installation" title="Installation">

HoverCard is part of Negentropy UI and wraps `@ui-sdk/svelte/hover-card`.
Import the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The controller creator is re-exported so one card can serve many links.

</Section>

<Section id="usage" title="Usage">

The root renders no element of its own: it holds the state and connects the
parts. `HoverCardTrigger` is a link by default — pressing it follows the link,
while resting the pointer on it or keeping keyboard focus on it opens
`HoverCardContent` beside it.

<CodeBlock code={usageCode} />

The card waits `delay` (600ms) before opening and `closeDelay` (300ms) before
closing, so moving the pointer from the link into the card keeps it open. The
ui-sdk writes `position: fixed` and the coordinates onto the content, and
`position: absolute` plus the along-edge offset onto the arrow; the wrappers
add only appearance, so never set position or inset on them yourself.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="With an arrow"
  description="HoverCardArrow points at the trigger. The wrapper turns it to face the side the card landed on."
  source={hoverCardArrowRaw}
  component={HoverCardArrowDemo}
/>

<DemoShow
  title="Side and alignment"
  description="side and align place the card; it flips when there is no room. sideOffset sets the gap."
  source={hoverCardPlacementRaw}
  component={HoverCardPlacement}
/>

<DemoShow
  title="One card, many links"
  description="A shared controller connects triggers outside the card. Each passes a payload the content renders, so a feed needs only one card."
  source={hoverCardSharedRaw}
  component={HoverCardShared}
/>

<DemoShow
  title="Controlled"
  description="bind:open drives the card from outside. delay and closeDelay tune the hover timing."
  source={hoverCardControlledRaw}
  component={HoverCardControlled}
/>

</Section>

<Section id="variants" title="Variants">

The content chooses its side and alignment; both flip when there is no room.

<PropsTable caption="HoverCardContent side" rows={sideRows} />

<PropsTable caption="HoverCardContent align" rows={alignRows} />

State attributes for styling: `data-open` and `data-closed` on the trigger,
content and arrow; `data-starting-style` for the first frame and
`data-ending-style` while it animates out; `data-side` and `data-align` for the
placement it landed on, and `data-arrow-clamped` when the arrow had to stop
short of the trigger's centre.

Positioning CSS variables the ui-sdk writes: `--transform-origin` on the
content, which the wrapper uses as its transform origin so the card scales from
the trigger; `--anchor-width`, `--anchor-height`, `--available-width` and
`--available-height` for sizing against the trigger and the room left; and
`--arrow-offset` for pointing a pseudo-element at the trigger without an Arrow
part.

</Section>

<Section id="api" title="API reference">

The root owns the hover timing; the parts forward everything else to the
ui-sdk HoverCard.

<PropsTable caption="HoverCard (root)" rows={rootRows} />

<PropsTable caption="HoverCardTrigger" rows={triggerRows} />

<PropsTable caption="HoverCardContent" rows={contentRows} />

<PropsTable caption="HoverCardArrow" rows={arrowRows} />

<PropsTable caption="createHoverCardController<Payload>()" rows={controllerRows} />

<PropsTable caption="State" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- The trigger stays a plain link and the card is a preview beside it, not a dialog. It takes no focus away from the page when it opens on hover.
- **Tab** onto the link opens the card after `delay`; with the card open, Tab moves into it and **Shift+Tab** returns to the link. Tab out of the card moves on past the link and closes it.
- Keyboard focus opens the card after the same delay as the pointer, so tabbing through a page of links does not flash a card at every stop. Leaving the link before the delay keeps focus from opening it later.
- **Enter** follows the link. **Escape** closes the card and leaves focus on the link; Escape inside the card closes it and returns focus to the link.
- The card stays open while focus is in it, even when the pointer leaves. Focus leaving the card closes it.
- Touch screens have no hover, so a tap follows the link without opening the card. Anything in the card must also be on the page the link goes to — never put the only copy of a control or a piece of information in a hover card.
- A click that focuses the link does not open the card from focus, so pressing the link navigates as expected.
- Give the link text that makes sense on its own, since the card is supplementary. Mark decorative icons `aria-hidden="true"`.
- Use a tooltip for a short label and a hover card for rich preview content. For content that must be reachable on touch, use a popover or a dialog instead.
- Under `prefers-reduced-motion` the wrapper drops the scale and fade transition, so the card appears and disappears without movement.

</Section>
