<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import PopoverBasic from "../../demos/popover/basic.svelte"
  import popoverBasicRaw from "../../demos/popover/basic.svelte?raw"
  import PopoverPlacement from "../../demos/popover/placement.svelte"
  import popoverPlacementRaw from "../../demos/popover/placement.svelte?raw"
  import PopoverArrowDemo from "../../demos/popover/arrow.svelte"
  import popoverArrowRaw from "../../demos/popover/arrow.svelte?raw"
  import PopoverControlled from "../../demos/popover/controlled.svelte"
  import popoverControlledRaw from "../../demos/popover/controlled.svelte?raw"
  import PopoverHover from "../../demos/popover/hover.svelte"
  import popoverHoverRaw from "../../demos/popover/hover.svelte?raw"
  import PopoverShortcutDemo from "../../demos/popover/shortcut.svelte"
  import popoverShortcutRaw from "../../demos/popover/shortcut.svelte?raw"
  import {
    triggerToneRows,
    triggerSizeRows,
    closeToneRows,
    presentationRows,
    rootRows,
    triggerRows,
    contentRows,
    arrowRows,
    titleDescriptionRows,
    closeRows,
    shortcutRows,
  } from "../data/popover"

  const installCode = `import {
  Popover, PopoverTrigger, PopoverContent, PopoverArrow,
  PopoverTitle, PopoverDescription, PopoverClose, PopoverShortcut,
} from "@fractaldesign/negentropy-ui/popover"`

  const usageCode = `<script lang="ts">
  import {
    Popover, PopoverTrigger, PopoverContent,
    PopoverTitle, PopoverDescription, PopoverClose,
  } from "@fractaldesign/negentropy-ui/popover"
  import { Share2 } from "@lucide/svelte"
<\/script>

<Popover>
  <PopoverTrigger>
    <Share2 aria-hidden="true" />
    Share
  </PopoverTrigger>
  <PopoverContent>
    <div class="flex flex-col gap-1">
      <PopoverTitle>Share this page</PopoverTitle>
      <PopoverDescription>Anyone with the link can view it.</PopoverDescription>
    </div>
    <div class="rounded-md border border-line bg-elevated px-3 py-2 font-mono text-xs text-muted">
      negentropy.ui/docs/popover
    </div>
    <div class="flex justify-end">
      <PopoverClose>Done</PopoverClose>
    </div>
  </PopoverContent>
</Popover>`
</script>

<DemoShow
  title="Basic"
  description="Click, Enter or Space opens it; clicking the open trigger closes it. Focus moves to the first focusable element inside, and Escape returns it to the trigger."
  source={popoverBasicRaw}
  component={PopoverBasic}
/>

<Section id="installation" title="Installation">

Popover is part of Negentropy UI and wraps `@ui-sdk/svelte/popover`. Import the
parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The ui-sdk positions the panel against its trigger, flips it when there isn't
room, and manages focus and dismissal.

</Section>

<Section id="usage" title="Usage">

Put the trigger and content inside the root. The title names the panel and the
description describes it. The wrapper supplies the surface, border, corners,
shadow and `transform-origin: var(--transform-origin)`; the ui-sdk writes the
position, so don't set `position`, `inset` or `margin` yourself. Long content
belongs in an inner scrolling element, because the panel must not clip an arrow
that sits outside its edge.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Placement"
  description="side picks the edge and align lines the panel up along it. start and end follow the reading direction. It flips when there isn't room."
  source={popoverPlacementRaw}
  component={PopoverPlacement}
/>

<DemoShow
  title="Arrow"
  description="PopoverArrow points at the trigger from the side the panel landed on. The wrapper gives it the panel's fill and border and offsets it per side; arrowPadding keeps it clear of the corners."
  source={popoverArrowRaw}
  component={PopoverArrowDemo}
/>

<DemoShow
  title="Controlled"
  description="bind:open keeps the state in the parent. details.cancel() in onOpenChange refuses a change."
  source={popoverControlledRaw}
  component={PopoverControlled}
/>

<DemoShow
  title="Open on hover"
  description="delay is how long the pointer rests before it opens; closeDelay is the grace period once the pointer leaves both the trigger and the panel."
  source={popoverHoverRaw}
  component={PopoverHover}
/>

<DemoShow
  title="Keyboard shortcut"
  description="shortcut presses the trigger from anywhere and sets aria-keyshortcuts; PopoverShortcut renders the keys for this platform."
  source={popoverShortcutRaw}
  component={PopoverShortcutDemo}
/>

</Section>

<Section id="variants" title="Variants">

Trigger and Close take tone and size; the root can present as a sheet on small
touch screens.

<PropsTable caption="PopoverTrigger tone" rows={triggerToneRows} />

<PropsTable caption="PopoverTrigger size" rows={triggerSizeRows} />

<PropsTable caption="PopoverClose tone" rows={closeToneRows} />

<PropsTable caption="Popover presentation" rows={presentationRows} />

State attributes: `data-open`, `data-closed`, `data-side`, `data-align`,
`data-presentation`, `data-starting-style`, `data-ending-style`,
`data-arrow-clamped`. CSS variables on the content: `--anchor-width`,
`--anchor-height`, `--available-width`, `--available-height`,
`--transform-origin`, `--arrow-offset`. Match the trigger's width with
`class="w-[var(--anchor-width)]"`, and bound a long panel with
`max-h-[var(--available-height)]` plus an inner `min-h-0 flex-1 overflow-y-auto`
area. `--available-width` and `--available-height` don't inherit, so a child
that needs one copies it onto itself first.

</Section>

<Section id="api" title="API reference">

The root owns the open state and the hover timing; the parts forward the rest
to the ui-sdk Popover.

<PropsTable caption="Popover (root)" rows={rootRows} />

<PropsTable caption="PopoverTrigger" rows={triggerRows} />

<PropsTable caption="PopoverContent" rows={contentRows} />

<PropsTable caption="PopoverArrow" rows={arrowRows} />

<PropsTable caption="PopoverTitle / PopoverDescription" rows={titleDescriptionRows} />

<PropsTable caption="PopoverClose" rows={closeRows} />

<PropsTable caption="PopoverShortcut" rows={shortcutRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- The trigger is a button that opens a dialog, and focus inside follows the WAI-ARIA dialog pattern. It reflects the open state and points to the panel it controls with `aria-expanded` and `aria-controls`.
- Opening moves focus to the first focusable element. Each time focus moves in, the panel is named by `PopoverTitle` and described by `PopoverDescription`.
- **Shift+Tab** from the first element returns focus to the trigger; **Tab** from the last moves to the element after the trigger. Focus leaving the panel closes it.
- **Escape** closes it and returns focus to the trigger — except while an input method is composing text. A close button does the same.
- A touch press focuses the panel itself so no on-screen keyboard appears. Opening on hover leaves focus where it was.
- With `modal` true or trap-focus, **Tab** stays inside; true also locks scroll and makes the page inert, and an outside press only closes the panel.
- An outside press reaches what it hits, and a press on empty space returns focus to the trigger. Pressing a scrollbar outside leaves it open.
- Give an icon-only trigger or close button an `aria-label`. `PopoverArrow` is decorative and needs no name.
- When the trigger is removed while the panel is open, focus moves to the element after where it was.

</Section>
