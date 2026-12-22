<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import WaterfallNetwork from "../../demos/waterfall/network.svelte"
  import waterfallNetworkRaw from "../../demos/waterfall/network.svelte?raw"
  import WaterfallNestedSpans from "../../demos/waterfall/nested-spans.svelte"
  import waterfallNestedSpansRaw from "../../demos/waterfall/nested-spans.svelte?raw"
  import WaterfallZoom from "../../demos/waterfall/zoom.svelte"
  import waterfallZoomRaw from "../../demos/waterfall/zoom.svelte?raw"
  import WaterfallAutomaticRows from "../../demos/waterfall/automatic-rows.svelte"
  import waterfallAutomaticRowsRaw from "../../demos/waterfall/automatic-rows.svelte?raw"
  import {
    compositionRows,
    rowStateRows,
    cssVarRows,
    rootRows,
    rowRows,
    rowPartRows,
    headerRows,
    axisRows,
    helperRows,
  } from "../data/waterfall"

  const installCode = `import {
  Waterfall, WaterfallHeaderRow, WaterfallColumnHeader, WaterfallAxis,
  WaterfallTick, WaterfallMark, WaterfallRow, WaterfallRowHeader,
  WaterfallIndicator, WaterfallCell, WaterfallBar,
} from "@fractaldesign/negentropy-ui/waterfall"`

  const usageCode = `<script lang="ts">
  import {
    Waterfall, WaterfallBar, WaterfallRow, WaterfallRowHeader,
    type WaterfallData,
  } from "@fractaldesign/negentropy-ui/waterfall"

  const requests: WaterfallData = [
    { value: "document", label: "/", start: 0, duration: 182 },
    { value: "script", label: "app.js", start: 192, duration: 410 },
  ]
<\/script>

<Waterfall aria-label="Network requests" items={requests}>
  {#each requests as request (request.value)}
    <WaterfallRow value={request.value}>
      <WaterfallRowHeader>{request.label}</WaterfallRowHeader>
      <WaterfallBar />
    </WaterfallRow>
  {/each}
</Waterfall>`
</script>

<DemoShow
  title="Network requests"
  description="A header row with an axis and a DOMContentLoaded mark. Arrow keys move between requests; Right moves into a row's cells, where each bar reads out its start and duration."
  source={waterfallNetworkRaw}
  component={WaterfallNetwork}
/>

<Section id="installation" title="Installation">

Waterfall is part of Negentropy UI and wraps `@ui-sdk/svelte/waterfall`.
Install and import the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The bar, axis and row layout is already baked into the wrappers, driven by the
`--waterfall-start`, `--waterfall-size` and `--waterfall-level` variables the
primitive writes.

</Section>

<Section id="usage" title="Usage">

Each span has a `value`, a `label`, a `start` and a `duration` in
milliseconds, and the spans it started as `children`. Pass every span as
`items` and render a `WaterfallRow` for each with the span's value. Rows are
flat siblings: the waterfall reads each one's level and place from `items`.
Give it an accessible name.

<CodeBlock code={usageCode} />

With no children at all, the waterfall renders a row per span itself —
header, indicator and bar included — so a flat list needs no markup.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Nested spans"
  description="Click an indicator or press Right/Left on a row to expand and collapse. Enter or Space selects. visibleWaterfallRows flattens the open spans; the controller drives Expand all and Collapse all."
  source={waterfallNestedSpansRaw}
  component={WaterfallNestedSpans}
/>

<DemoShow
  title="Zoom"
  description="range sets the stretch of time the axis shows. Bars outside it shrink to its edges, and the axis labels every other tick when it gets narrow. The axis children snippet renders custom ticks."
  source={waterfallZoomRaw}
  component={WaterfallZoom}
/>

<DemoShow
  title="Automatic rows"
  description="With no children the waterfall renders every span's row, header, indicator and bar for you. defaultValue preselects a span."
  source={waterfallAutomaticRowsRaw}
  component={WaterfallAutomaticRows}
/>

</Section>

<Section id="variants" title="Variants">

Waterfall has no tone or size props. Its variants are structural: flat or
nested spans, an optional header row and axis, a controlled time range, and
row state.

<PropsTable caption="Composition" rows={compositionRows} />

<PropsTable caption="Row state (data attributes)" rows={rowStateRows} />

<PropsTable caption="CSS variables" rows={cssVarRows} />

</Section>

<Section id="api" title="API reference">

Every part forwards all HTML attributes plus the ui-sdk `render` and
`children` snippets, which receive that part's state.

<PropsTable caption="Waterfall (root)" rows={rootRows} />

<PropsTable caption="WaterfallRow" rows={rowRows} />

<PropsTable caption="WaterfallRowHeader / WaterfallIndicator / WaterfallCell / WaterfallBar" rows={rowPartRows} />

<PropsTable caption="WaterfallHeaderRow / WaterfallColumnHeader" rows={headerRows} />

<PropsTable caption="WaterfallAxis / WaterfallTick / WaterfallMark" rows={axisRows} />

<PropsTable caption="Helpers" rows={helperRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA treegrid pattern. Rows have `role="row"` with `aria-level`, `aria-posinset`, `aria-setsize`, `aria-selected` on the selected row and `aria-expanded` on spans with children.
- `WaterfallRowHeader` is a `rowheader`, so screen readers repeat the span's name as focus moves down a column. Each bar is a `gridcell` labelled with its start and duration.
- The axis and its ticks are hidden from screen readers, who hear each bar's own times instead. Times are formatted with `Intl` in the page's language.
- One tab stop: **Tab** enters at the selected row, or the first, and returns to the row or cell focused last.
- **Down/Up** move between rows, keeping the column when in a cell. **Right** expands a row or moves into its first cell; **Left** moves back through cells, collapses, then goes to the parent.
- **Home/End** go to the first or last row (or the row's first/last cell); with **Ctrl** (⌘ on a Mac) to the column's ends. **PageUp/PageDown** move a page of rows.
- **Enter/Space** select the focused row. Typing focuses the next row whose label starts with that text.
- In right-to-left text, Left and Right swap. When virtualizing, give the root `aria-rowcount` and each row `aria-rowindex` so the whole trace is counted.

</Section>
