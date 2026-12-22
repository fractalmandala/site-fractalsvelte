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
</script>

<div class="w-full max-w-sm">
  <Timeline aria-label="Changelog">
    <TimelineItem>
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTitle>
        {#snippet render({ props })}
          <h3 {...props}>Version 2.4</h3>
        {/snippet}
      </TimelineTitle>
      <TimelineTime datetime="2026-10-28">October 28</TimelineTime>
      <TimelineDescription>Faster search and resumable uploads.</TimelineDescription>
    </TimelineItem>
    <TimelineItem>
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTitle>
        {#snippet render({ props })}
          <h3 {...props}>Version 2.3</h3>
        {/snippet}
      </TimelineTitle>
      <TimelineTime datetime="2026-09-30">September 30</TimelineTime>
      <TimelineDescription>Shared links and a new sidebar.</TimelineDescription>
    </TimelineItem>
  </Timeline>
</div>
