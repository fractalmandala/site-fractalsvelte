<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ScrollAreaBasic from "../../demos/scroll-area/basic.svelte"
  import scrollAreaBasicRaw from "../../demos/scroll-area/basic.svelte?raw"
  import ScrollAreaHorizontal from "../../demos/scroll-area/horizontal.svelte"
  import scrollAreaHorizontalRaw from "../../demos/scroll-area/horizontal.svelte?raw"
  import ScrollAreaBothAxes from "../../demos/scroll-area/both-axes.svelte"
  import scrollAreaBothAxesRaw from "../../demos/scroll-area/both-axes.svelte?raw"
  import ScrollAreaControllerDemo from "../../demos/scroll-area/controller.svelte"
  import scrollAreaControllerRaw from "../../demos/scroll-area/controller.svelte?raw"
  import ScrollAreaFollowToEnd from "../../demos/scroll-area/follow-to-end.svelte"
  import scrollAreaFollowToEndRaw from "../../demos/scroll-area/follow-to-end.svelte?raw"
  import {
    typeRows,
    orientationRows,
    cssVarRows,
    rootRows,
    viewportRows,
    contentRows,
    scrollbarRows,
    thumbRows,
    scrollToEndRows,
    controllerRows,
    stateRows,
  } from "../data/scroll-area"

  const installCode = `import {
  ScrollArea, ScrollAreaViewport, ScrollAreaContent,
  ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaCorner, ScrollAreaScrollToEnd,
} from "@fractaldesign/negentropy-ui/scroll-area"`

  const usageCode = `<script lang="ts">
  import {
    ScrollArea, ScrollAreaViewport, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaThumb,
  } from "@fractaldesign/negentropy-ui/scroll-area"

  const tags = Array.from({ length: 30 }, (_, i) => "v1.2.0-beta." + (30 - i))
<\/script>

<ScrollArea class="h-64 w-full max-w-xs">
  <ScrollAreaViewport role="region" aria-label="Tags">
    <ScrollAreaContent>
      <ul class="divide-y divide-line">
        {#each tags as tag (tag)}
          <li class="py-1.5 font-mono text-xs">{tag}</li>
        {/each}
      </ul>
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar>
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
</ScrollArea>`
</script>

<DemoShow
  title="Basic"
  description="Scroll with the wheel, the keyboard or the thumb. The scrollbar shows while the pointer is over the list."
  source={scrollAreaBasicRaw}
  component={ScrollAreaBasic}
/>

<Section id="installation" title="Installation">

Scroll Area is part of Negentropy UI and wraps
`@ui-sdk/svelte/scroll-area`. Install and import the parts from the npm
package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`. The browser still does the scrolling, so the wheel, touch,
keyboard and find in page work as usual, while the parts add edge state, drag
paging and follow-to-end.

</Section>

<Section id="usage" title="Usage">

Put the content inside a viewport, then add a scrollbar for each axis you
want to style. The viewport is the real scroller: give the root a size and
the viewport fills it. Render only the scrollbars you want — with none, the
browser's own scrollbars stay.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Horizontal"
  description="A horizontal scrollbar scrolls the inline axis, so the row grows as wide as it needs. Drag it, or use Shift and the wheel."
  source={scrollAreaHorizontalRaw}
  component={ScrollAreaHorizontal}
/>

<DemoShow
  title="Both axes"
  description="With both scrollbars, each stops short of the corner where they meet, which ScrollAreaCorner fills."
  source={scrollAreaBothAxesRaw}
  component={ScrollAreaBothAxes}
/>

<DemoShow
  title="Controller"
  description="createScrollAreaController() scrolls the area from buttons outside it, smoothly or instantly."
  source={scrollAreaControllerRaw}
  component={ScrollAreaControllerDemo}
/>

<DemoShow
  title="Follow to end"
  description="stickToEnd starts at the bottom and keeps new messages in view. Scroll up to let go; Jump to latest sticks again."
  source={scrollAreaFollowToEndRaw}
  component={ScrollAreaFollowToEnd}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="type — when scrollbars show" rows={typeRows} />

<PropsTable caption="ScrollAreaScrollbar orientation" rows={orientationRows} />

The wrapper shows a scrollbar under `data-visible` and darkens its thumb under
`data-scrolling`, `data-hovering` and `data-dragging`. The root also carries
`data-overflow-x`, `data-overflow-y`, `data-at-start`, `data-at-end`,
`data-at-x-start`, `data-at-x-end`, `data-at-y-start`, `data-at-y-end` and
`data-sticking`.

<PropsTable caption="Root CSS variables" rows={cssVarRows} />

These variables are not inherited, so scrolling restyles the root and never
the content. A child of the root that reads one takes it with
`--scroll-area-overflow-y-start: inherit`.

</Section>

<Section id="api" title="API reference">

Every part forwards all HTML attributes plus the ui-sdk `render` and
`children` snippets, which receive that part's state.

<PropsTable caption="ScrollArea (root)" rows={rootRows} />

<PropsTable caption="ScrollAreaViewport" rows={viewportRows} />

<PropsTable caption="ScrollAreaContent" rows={contentRows} />

<PropsTable caption="ScrollAreaScrollbar" rows={scrollbarRows} />

<PropsTable caption="ScrollAreaThumb / ScrollAreaCorner" rows={thumbRows} />

<PropsTable caption="ScrollAreaScrollToEnd" rows={scrollToEndRows} />

<PropsTable caption="ScrollAreaController" rows={controllerRows} />

<PropsTable caption="State (snippets)" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- No WAI-ARIA pattern covers scroll areas: the viewport is a native scroller, and keyboard access follows axe's `scrollable-region-focusable` rule.
- Make the viewport a landmark with `role="region"` and an `aria-label` when it is worth finding, or give a chat `role="log"`.
- Once focus is inside the viewport, **Arrow keys**, **Page Up/Down**, **Home**, **End** and **Space** scroll it natively.
- A viewport that scrolls and holds nothing focusable is a tab stop itself. One with links or fields inside is not, since Tab reaches them and they scroll it.
- Scrollbars and the corner are `aria-hidden`: screen readers scroll the viewport themselves. Pressing a scrollbar never moves focus.
- Dragging the thumb selects no text, pauses scroll snapping until the pointer lifts, and **Escape** puts the content back where the drag started.
- Pressing the track pages toward the pointer by most of a viewport and keeps paging while held; with **Alt** (**Option** on a Mac) it jumps there and drags instead.
- A wheel over a scrollbar scrolls the viewport, then the page once the viewport cannot scroll further.
- `ScrollAreaScrollToEnd` is inert while hidden, so it never takes focus; from the keyboard, focus moves to the viewport instead of the page.

</Section>
