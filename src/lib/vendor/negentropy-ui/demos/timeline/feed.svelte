<script lang="ts">
  import {
    Timeline,
    TimelineItem,
    TimelineMarker,
    TimelineConnector,
    TimelineTitle,
    TimelineTime,
    TimelineDescription,
  } from "@fractaldesign/negentropy-ui/timeline"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const updates = [
    { id: 1, author: "Ada", date: "2026-11-10", time: "Nov 10", text: "Shipped the new onboarding flow." },
    { id: 2, author: "Grace", date: "2026-11-10", time: "Nov 10", text: "Fixed the flaky upload test." },
    { id: 3, author: "Linus", date: "2026-11-09", time: "Nov 9", text: "Moved the docs to the new theme." },
    { id: 4, author: "Margaret", date: "2026-11-09", time: "Nov 9", text: "Wrote the launch checklist." },
    { id: 5, author: "Ada", date: "2026-11-08", time: "Nov 8", text: "Cut search latency in half." },
    { id: 6, author: "Grace", date: "2026-11-07", time: "Nov 7", text: "Added keyboard shortcuts to the editor." },
  ]

  let count = $state(3)
  let busy = $state(false)

  function loadMore() {
    busy = true
    setTimeout(() => {
      count += 3
      busy = false
    }, 600)
  }
</script>

<div class="w-full max-w-sm space-y-3">
  <Button size="sm" tone="outline" disabled={busy || count >= updates.length} onclick={loadMore}>
    {busy ? "Loading…" : "Load more"}
  </Button>
  <Timeline feed {busy} aria-label="Team updates">
    {#each updates.slice(0, count) as update (update.id)}
      <TimelineItem>
        <TimelineMarker />
        <TimelineConnector />
        <TimelineTitle>{update.author}</TimelineTitle>
        <TimelineTime datetime={update.date}>{update.time}</TimelineTime>
        <TimelineDescription>{update.text}</TimelineDescription>
      </TimelineItem>
    {/each}
  </Timeline>
</div>
