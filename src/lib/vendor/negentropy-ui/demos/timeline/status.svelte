<script lang="ts">
  import {
    Timeline,
    TimelineItem,
    TimelineMarker,
    TimelineConnector,
    TimelineTitle,
    TimelineTime,
    TimelineDescription,
    createTimelineController,
    type TimelineStatus,
  } from "@fractaldesign/negentropy-ui/timeline"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Check } from "@lucide/svelte"

  const steps: {
    value: string
    title: string
    dateTime: string
    time: string
    description: string
    status: TimelineStatus
  }[] = [
    {
      value: "placed",
      title: "Order placed",
      dateTime: "2026-11-01",
      time: "Nov 1",
      description: "We received your order.",
      status: "complete",
    },
    {
      value: "packed",
      title: "Packed",
      dateTime: "2026-11-02",
      time: "Nov 2",
      description: "Your items left the shelf.",
      status: "complete",
    },
    {
      value: "shipped",
      title: "Shipped, in progress",
      dateTime: "2026-11-03",
      time: "Nov 3",
      description: "On its way with the carrier.",
      status: "current",
    },
    {
      value: "delivered",
      title: "Delivered",
      dateTime: "2026-11-05",
      time: "Nov 5",
      description: "Expected by Thursday.",
      status: "upcoming",
    },
  ]

  const controller = createTimelineController()
</script>

<div class="w-full max-w-sm space-y-3">
  <Button size="sm" tone="outline" onclick={() => controller.focus("shipped")}>
    Go to current step
  </Button>
  <Timeline aria-label="Order status" {controller}>
    {#each steps as step (step.value)}
      <TimelineItem value={step.value} status={step.status}>
        <TimelineMarker>
          {#if step.status === "complete"}<Check aria-hidden="true" />{/if}
        </TimelineMarker>
        <TimelineConnector />
        <TimelineTitle>{step.title}</TimelineTitle>
        <TimelineTime datetime={step.dateTime}>{step.time}</TimelineTime>
        <TimelineDescription>{step.description}</TimelineDescription>
      </TimelineItem>
    {/each}
  </Timeline>
</div>
