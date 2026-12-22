<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ResizableBasic from "../../demos/resizable/basic.svelte"
  import resizableBasicRaw from "../../demos/resizable/basic.svelte?raw"
  import ResizableVertical from "../../demos/resizable/vertical.svelte"
  import resizableVerticalRaw from "../../demos/resizable/vertical.svelte?raw"
  import ResizableCollapsibleRail from "../../demos/resizable/collapsible-rail.svelte"
  import resizableCollapsibleRailRaw from "../../demos/resizable/collapsible-rail.svelte?raw"
  import ResizableSizesInPixels from "../../demos/resizable/sizes-in-pixels.svelte"
  import resizableSizesInPixelsRaw from "../../demos/resizable/sizes-in-pixels.svelte?raw"
  import ResizableControlled from "../../demos/resizable/controlled.svelte"
  import resizableControlledRaw from "../../demos/resizable/controlled.svelte?raw"
  import ResizableControllerDemo from "../../demos/resizable/controller.svelte"
  import resizableControllerRaw from "../../demos/resizable/controller.svelte?raw"
  import ResizableSavedLayout from "../../demos/resizable/saved-layout.svelte"
  import resizableSavedLayoutRaw from "../../demos/resizable/saved-layout.svelte?raw"
  import ResizableDisabled from "../../demos/resizable/disabled.svelte"
  import resizableDisabledRaw from "../../demos/resizable/disabled.svelte?raw"
  import {
    orientationRows,
    sizeRows,
    stateAttrRows,
    rootRows,
    panelRows,
    handleRows,
    controllerRows,
    reasonRows,
    reExportRows,
  } from "../data/resizable"

  const installCode = `import { Resizable, ResizablePanel, ResizableHandle } from "@fractaldesign/negentropy-ui/resizable"`

  const usageCode = `<script lang="ts">
  import { Resizable, ResizablePanel, ResizableHandle } from "@fractaldesign/negentropy-ui/resizable"
<\/script>

<Resizable>
  <ResizablePanel defaultSize={35} minSize={20}>
    <h3 class="text-sm font-medium text-fg">Files</h3>
    <ul class="mt-1 space-y-1 text-sm text-muted">
      <li>page.svelte</li>
      <li>layout.svelte</li>
      <li>app.css</li>
    </ul>
  </ResizablePanel>
  <ResizableHandle aria-label="Resize files" />
  <ResizablePanel defaultSize={65} minSize={40}>
    <Resizable orientation="vertical">
      <ResizablePanel defaultSize={60} minSize={30}>
        <h3 class="text-sm font-medium text-fg">page.svelte</h3>
        <span class="text-xs text-muted">Saved just now</span>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize editor" />
      <ResizablePanel defaultSize={40} minSize={30}>
        <h3 class="text-sm font-medium text-fg">Terminal</h3>
        <span class="text-xs text-muted">Ready on port 5173</span>
      </ResizablePanel>
    </Resizable>
  </ResizablePanel>
</Resizable>`
</script>

<DemoShow
  title="Basic"
  description="Drag the handle beside Files, then the one between page.svelte and Terminal. A vertical group nests inside a panel."
  source={resizableBasicRaw}
  component={ResizableBasic}
/>

<Section id="installation" title="Installation">

Resizable is part of Negentropy UI and wraps `@ui-sdk/svelte/resizable`.
Install and import the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Put a `ResizableHandle` between every pair of panels you want to resize, and
name it with `aria-label`. The group lays its panels out in a row, so it needs
a size — the wrapper gives it one. Each panel's size is a percentage of the
space the panels share, and a group can sit inside a panel.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Vertical"
  description="orientation='vertical' stacks the panels; the handle runs across them and Up/Down move it."
  source={resizableVerticalRaw}
  component={ResizableVertical}
/>

<DemoShow
  title="Collapsible rail"
  description="Drag the sidebar past the midpoint, double-click its handle, or focus it and press Enter. It collapses to a 48px icon rail."
  source={resizableCollapsibleRailRaw}
  component={ResizableCollapsibleRail}
/>

<DemoShow
  title="Sizes in pixels"
  description="Pixel and rem bounds hold as the group resizes: Docs never gets narrower than 160px or wider than 320px."
  source={resizableSizesInPixelsRaw}
  component={ResizableSizesInPixels}
/>

<DemoShow
  title="Controlled"
  description="bind:layout owns the split. The readout shows the live percentages and the reason for the last change."
  source={resizableControlledRaw}
  component={ResizableControlled}
/>

<DemoShow
  title="Controller"
  description="createResizableController() resizes the group from anywhere: collapse, expand, or set one panel to an exact size."
  source={resizableControllerRaw}
  component={ResizableControllerDemo}
/>

<DemoShow
  title="Saved layout"
  description="autoSaveId writes the layout when an interaction completes and restores it on the next visit. Give panels an id so the saved sizes survive changes elsewhere on the page."
  source={resizableSavedLayoutRaw}
  component={ResizableSavedLayout}
/>

<DemoShow
  title="Disabled"
  description="disabled on the group stops every handle and takes them out of the tab order; disabled on one handle stops only that separator, so the panels past it keep their sizes."
  source={resizableDisabledRaw}
  component={ResizableDisabled}
/>

</Section>

<Section id="variants" title="Variants">

Resizable has no visual variants — its shapes come from orientation, sizing
and state. The wrapper paints the group as a bordered surface, the panels as
padded columns, and the handle as a hairline that darkens on hover, drag and
focus. Put a `<div />` inside a handle to show the grip.

<PropsTable caption="Orientation" rows={orientationRows} />

<PropsTable caption="Size values (ResizableSize)" rows={sizeRows} />

<PropsTable caption="State attributes" rows={stateAttrRows} />

A collapsed panel at size 0 also gets `inert`, so its content leaves the tab
order and the accessibility tree. Use a non-zero `collapsedSize` for an icon
rail that stays readable.

</Section>

<Section id="api" title="API reference">

Every part forwards all HTML attributes plus the ui-sdk `render` and
`children` snippets, which receive that part's state.

<PropsTable caption="Resizable (root)" rows={rootRows} />

<PropsTable caption="ResizablePanel" rows={panelRows} />

<PropsTable caption="ResizableHandle" rows={handleRows} />

<PropsTable caption="ResizableController" rows={controllerRows} />

<PropsTable caption="Change reasons and details" rows={reasonRows} />

<PropsTable caption="Re-exports from @fractaldesign/negentropy-ui/resizable" rows={reExportRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Handles follow the WAI-ARIA window splitter pattern: each is a focusable `role="separator"` whose `aria-valuenow` is the size of the panel before it, with `aria-valuemin` and `aria-valuemax` as far as the panels allow.
- `aria-controls` points at the panel the handle resizes, and `aria-orientation` runs across the group — a horizontal group's separator is vertical.
- Name every handle with `aria-label`, like "Resize files". A handle has no text content of its own.
- **Left/Right** (horizontal group) or **Up/Down** (vertical group) move the handle by `step`; with **Shift** by `largeStep`. Arrows across the group's axis do nothing.
- **Home** and **End** move the handle as far as the panels allow. Home collapses a collapsible panel; End grows it to its maximum.
- **Enter** collapses or restores a collapsible panel beside the handle. A double-click does the same.
- A panel at its minimum passes the rest of a move on to the next one, so a drag never stalls at a bound.
- Disabled handles leave the tab order, report `aria-disabled`, and stop a move from reaching the panels past them.
- A handle only joins the tab order once the group has laid its panels out, so server-rendered HTML never exposes a separator without a value.
- A panel collapsed to size 0 is `inert`: its content is neither focusable nor read by assistive technology.
- The hit area reaches at least 10px across the line, and 24px for touch, so a thin separator is still easy to grab.

</Section>
