<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import TimelineActivity from "../../demos/timeline/activity.svelte"
  import timelineActivityRaw from "../../demos/timeline/activity.svelte?raw"
  import TimelineStatus from "../../demos/timeline/status.svelte"
  import timelineStatusRaw from "../../demos/timeline/status.svelte?raw"
  import TimelineHorizontal from "../../demos/timeline/horizontal.svelte"
  import timelineHorizontalRaw from "../../demos/timeline/horizontal.svelte?raw"
  import TimelineFeed from "../../demos/timeline/feed.svelte"
  import timelineFeedRaw from "../../demos/timeline/feed.svelte?raw"
  import TimelineTitleAsHeading from "../../demos/timeline/title-as-heading.svelte"
  import timelineTitleAsHeadingRaw from "../../demos/timeline/title-as-heading.svelte?raw"
  import {
    orientationRows,
    statusRows,
    listFeedRows,
    rootRows,
    itemRows,
    markerRows,
    textRows,
    controllerRows,
  } from "../data/timeline"

  const installCode = `import {
  Timeline,
  TimelineItem,
  TimelineMarker,
  TimelineConnector,
  TimelineTitle,
  TimelineTime,
  TimelineDescription,
} from "@fractaldesign/negentropy-ui/timeline"`

  const usageCode = `<script lang="ts">
  import {
    Timeline, TimelineItem, TimelineMarker, TimelineConnector,
    TimelineTitle, TimelineTime, TimelineDescription,
  } from "@fractaldesign/negentropy-ui/timeline"
<\/script>

<Timeline aria-label="Activity">
  <TimelineItem>
    <TimelineMarker />
    <TimelineConnector />
    <TimelineTitle>Deployed to production</TimelineTitle>
    <TimelineTime datetime="2026-11-10T14:32">2:32 PM</TimelineTime>
    <TimelineDescription>Version 2.4.1 is live.</TimelineDescription>
  </TimelineItem>
</Timeline>`
</script>

<DemoShow
  title="Activity"
  description="Tab into the list, then use Up and Down to move between events. Home and End jump to the first and last."
  source={timelineActivityRaw}
  component={TimelineActivity}
/>

<Section id="installation" title="Installation">

Timeline is part of Negentropy UI and wraps `@ui-sdk/svelte/timeline`. Install
and import the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Every part inside an item is optional. `TimelineMarker` is the dot or icon on
the line and `TimelineConnector` the line to the next event; both are hidden
from screen readers. Pass `datetime` to `TimelineTime` so the date is machine
readable while the text stays friendly, and give the root an `aria-label`.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Status"
  description="complete, current and upcoming style every part of an event. Tab lands on the current step first; the button focuses it from outside through a controller."
  source={timelineStatusRaw}
  component={TimelineStatus}
/>

<DemoShow
  title="Horizontal"
  description="orientation='horizontal' lays the events out as a row and swaps in Left and Right. Turning loop off stops at either end."
  source={timelineHorizontalRaw}
  component={TimelineHorizontal}
/>

<DemoShow
  title="Feed"
  description="feed turns the list into a WAI-ARIA feed of articles, so Page Down and Page Up move between them from anywhere inside one. busy sets aria-busy while more load."
  source={timelineFeedRaw}
  component={TimelineFeed}
/>

<DemoShow
  title="Title as a heading"
  description="The render snippet swaps the title for an h3, so people can also move between events by heading. Spread props onto the element."
  source={timelineTitleAsHeadingRaw}
  component={TimelineTitleAsHeading}
/>

</Section>

<Section id="variants" title="Variants">

Timeline has no tone or size props. Its variants are orientation, looping and
the list/feed role; an item's `status` drives the marker and connector.

<PropsTable caption="orientation" rows={orientationRows} />

<PropsTable caption="TimelineItem status" rows={statusRows} />

<PropsTable caption="list vs feed" rows={listFeedRows} />

State attributes for styling: `data-orientation`, `data-complete`,
`data-current`, `data-upcoming`, `data-first`, `data-last`, `data-busy`. The
root writes `--timeline-count` and each item `--timeline-index`.

</Section>

<Section id="api" title="API reference">

Every part forwards all HTML attributes plus the ui-sdk `render` and
`children` snippets, which receive that part's state.

<PropsTable caption="Timeline (root)" rows={rootRows} />

<PropsTable caption="TimelineItem" rows={itemRows} />

<PropsTable caption="TimelineMarker / TimelineConnector" rows={markerRows} />

<PropsTable caption="TimelineTitle / TimelineTime / TimelineDescription" rows={textRows} />

<PropsTable caption="createTimelineController()" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- A timeline is a `list` of `listitem`s named with `aria-label`. Each event is named by its title through `aria-labelledby` and described by its time and description through `aria-describedby`.
- With `feed` it follows the WAI-ARIA feed pattern: a `feed` of `article`s with `aria-posinset` and `aria-setsize`, and `aria-busy` while loading.
- The events share one tab stop (roving focus). **Tab** enters on the current event, else the first, and returns to the event focused last.
- **ArrowDown/ArrowUp** move between events vertically; **ArrowRight/ArrowLeft** horizontally, swapping in right-to-left text. **Home/End** jump to the first or last.
- In a feed, **PageDown/PageUp** move to the next or previous article from anywhere inside one.
- Arrow keys move only from an event itself, so links and buttons inside keep them; **Tab** moves from the event to those controls.
- The current event carries `aria-current="step"`. Markers and connectors are hidden from assistive technology, so say the status in the title or description too when it matters.

</Section>
