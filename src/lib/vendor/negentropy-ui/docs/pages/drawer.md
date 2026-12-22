<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import DrawerBasic from "../../demos/drawer/basic.svelte"
  import drawerBasicRaw from "../../demos/drawer/basic.svelte?raw"
  import DrawerSides from "../../demos/drawer/sides.svelte"
  import drawerSidesRaw from "../../demos/drawer/sides.svelte?raw"
  import DrawerSnapPoints from "../../demos/drawer/snap-points.svelte"
  import drawerSnapPointsRaw from "../../demos/drawer/snap-points.svelte?raw"
  import DrawerControlled from "../../demos/drawer/controlled.svelte"
  import drawerControlledRaw from "../../demos/drawer/controlled.svelte?raw"
  import DrawerOutletDemo from "../../demos/drawer/outlet.svelte"
  import drawerOutletRaw from "../../demos/drawer/outlet.svelte?raw"
  import {
    sideRows,
    snapPointRows,
    toneRows,
    driverRows,
    rootRows,
    triggerRows,
    backdropRows,
    contentRows,
    handleRows,
    titleDescriptionRows,
    closeRows,
    shortcutRows,
    outletRows,
  } from "../data/drawer"

  const installCode = `import {
  Drawer, DrawerTrigger, DrawerBackdrop, DrawerContent, DrawerHandle,
  DrawerTitle, DrawerDescription, DrawerClose, DrawerShortcut, DrawerOutlet,
} from "@fractaldesign/negentropy-ui/drawer"`

  const usageCode = `<script lang="ts">
  import {
    Drawer, DrawerTrigger, DrawerBackdrop, DrawerContent,
    DrawerTitle, DrawerDescription, DrawerClose, DrawerShortcut,
  } from "@fractaldesign/negentropy-ui/drawer"
  import { Minus, Plus, SlidersHorizontal } from "@lucide/svelte"

  let calories = $state(350)
<\/script>

<Drawer>
  <DrawerTrigger shortcut="mod+shift+d">
    <SlidersHorizontal aria-hidden="true" />
    Move goal
    <DrawerShortcut />
  </DrawerTrigger>
  <DrawerBackdrop />
  <DrawerContent>
    <div aria-hidden="true" class="mx-auto h-1 w-9 rounded-full bg-line-strong"></div>
    <div class="flex flex-col gap-1">
      <DrawerTitle>Move goal</DrawerTitle>
      <DrawerDescription>Set your daily activity goal.</DrawerDescription>
    </div>
    <div class="mt-auto flex flex-col gap-2">
      <DrawerClose value="submit">Submit</DrawerClose>
      <DrawerClose tone="outline">Cancel</DrawerClose>
    </div>
  </DrawerContent>
</Drawer>`
</script>

<DemoShow
  title="Basic"
  description="A bottom sheet sized to its content. Adjust the goal, then Submit or Cancel. Escape, a press outside, or a drag toward the bottom edge also closes it. shortcut opens it from anywhere: Cmd+Shift+D, or Ctrl+Shift+D elsewhere."
  source={drawerBasicRaw}
  component={DrawerBasic}
/>

<Section id="installation" title="Installation">

Drawer is part of Negentropy UI and wraps `@ui-sdk/svelte/drawer`. Import the
parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

It brings Dialog's focus and dismissal, plus dragging, snap points and a handle
you can use with the keyboard.

</Section>

<Section id="usage" title="Usage">

The content is the sheet. The drawer positions it inside a full-screen viewport
and moves it with `translate`, so the wrapper gives it a size, a surface and
corners per side and leaves positioning alone. The backdrop gets a color; the
drawer manages its opacity. Put long content in an inner
`min-h-0 flex-1 overflow-y-auto` area.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Sides"
  description="side picks the edge. start and end follow the writing direction. Left and right sheets are full height; bottom and top sheets size to their content up to 85dvh."
  source={drawerSidesRaw}
  component={DrawerSides}
/>

<DemoShow
  title="Snap points"
  description="It opens at 0.5 and can rest at 0.25, 0.5 or 1. Drag it, press the handle, or Tab to the handle and use Up, Down, Home and End. expandOnScroll moves the sheet before the list scrolls."
  source={drawerSnapPointsRaw}
  component={DrawerSnapPoints}
/>

<DemoShow
  title="Controlled"
  description="bind:open and bind:snapPoint keep both in the parent. details.cancel() in onOpenChange or onSnapPointChange refuses a change, and a canceled swipe springs back."
  source={drawerControlledRaw}
  component={DrawerControlled}
/>

<DemoShow
  title="Outlet"
  description="An outlet makes another element follow the sheet's progress. keyframes run from collapsed to fully expanded, so the inbox behind scales and rounds as you drag."
  source={drawerOutletRaw}
  component={DrawerOutletDemo}
/>

</Section>

<Section id="variants" title="Variants">

`side` picks the edge, `snapPoints` says where the sheet can rest, and Trigger
and Close take a tone.

<PropsTable caption="Drawer side" rows={sideRows} />

<PropsTable caption="SnapPoint" rows={snapPointRows} />

<PropsTable caption="DrawerTrigger / DrawerClose tone" rows={toneRows} />

<PropsTable caption="Drawer driver" rows={driverRows} />

State attributes: `data-side`, `data-snap-point`, `data-expanded`,
`data-dragging`, `data-interactive`, `data-driver`, `data-nested-open`,
`data-open`, `data-closed`. CSS variables: `--drawer-progress`, `--drawer-dim`,
`--drawer-expand`, `--drawer-stack`, `--keyboard-inset`. With
`dismissible=false`, Escape, outside presses, back gestures and swipes all
leave it open and `onDismissAttempt` reports what was tried. With `modalAbove`,
the page stays usable and undimmed at or below that point, like Maps.

</Section>

<Section id="api" title="API reference">

The root owns the open state and the snap points; every part forwards the rest
to the ui-sdk Drawer.

<PropsTable caption="Drawer (root)" rows={rootRows} />

<PropsTable caption="DrawerTrigger" rows={triggerRows} />

<PropsTable caption="DrawerBackdrop" rows={backdropRows} />

<PropsTable caption="DrawerContent" rows={contentRows} />

<PropsTable caption="DrawerHandle" rows={handleRows} />

<PropsTable caption="DrawerTitle / DrawerDescription" rows={titleDescriptionRows} />

<PropsTable caption="DrawerClose" rows={closeRows} />

<PropsTable caption="DrawerShortcut" rows={shortcutRows} />

<PropsTable caption="DrawerOutlet" rows={outletRows} />

`createDrawerController<Payload, Result>()` also exposes `getSnapPoint()` and
`setSnapPoint(point, options)` beside the usual open/close/toggle, and
`sheetPhysics` supplies the motion presets.

</Section>

<Section id="accessibility" title="Accessibility">

- It is a dialog: `role="dialog"` with `aria-modal` while modal, named by `DrawerTitle` and described by `DrawerDescription`.
- Focus moves inside on open and returns to the trigger on close. A touch open focuses the content so a field does not summon the keyboard immediately.
- `DrawerHandle` is a button and needs an accessible name. A press moves to the next larger snap point and wraps to the smallest; arrow keys along the sheet's axis move one point without wrapping; **Home** and **End** move to the ends.
- For a sheet with a single snap point, use a decorative bar with `aria-hidden="true"` instead of an inactive button.
- When the on-screen keyboard opens, the viewport shrinks and the focused field can scroll into view inside the sheet.
- With `modalAbove`, the page behind stays usable at or below that point and the backdrop lets presses through; announce the change with your own live region if it matters.
- A swipe reports the reason `"swipe"`, so a refused dismissal can be explained in `onDismissAttempt`.
- The drawer respects reduced motion, fading instead of sliding.

</Section>
