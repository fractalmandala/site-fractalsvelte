<script lang="ts">
  import {
    Waterfall,
    WaterfallHeaderRow,
    WaterfallColumnHeader,
    WaterfallAxis,
    WaterfallTick,
    WaterfallRow,
    WaterfallRowHeader,
    WaterfallIndicator,
    WaterfallBar,
    type WaterfallAxisState,
    type WaterfallData,
  } from "@fractaldesign/negentropy-ui/waterfall"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { ChevronRight } from "@lucide/svelte"

  const renderTrace: WaterfallData = [
    {
      value: "render",
      label: "render /dashboard",
      start: 0,
      duration: 1200,
      children: [
        { value: "session", label: "session", start: 20, duration: 80 },
        { value: "metrics", label: "metrics", start: 110, duration: 640 },
        { value: "alerts", label: "alerts", start: 110, duration: 260 },
        { value: "html", label: "stream html", start: 760, duration: 420 },
      ],
    },
  ]

  const renderSpans = [renderTrace[0], ...renderTrace[0].children!]
  const full: [number, number] = [0, 1200]

  function zoomed([start, end]: [number, number], factor: number) {
    const center = (start + end) / 2
    const half = Math.min(((end - start) * factor) / 2, full[1] / 2)
    const from = Math.min(Math.max(full[0], center - half), full[1] - half * 2)
    return [from, from + half * 2] as [number, number]
  }

  let range = $state(full)
</script>

<div class="w-full space-y-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => (range = zoomed(range, 0.5))}>Zoom in</Button>
    <Button size="sm" tone="outline" onclick={() => (range = zoomed(range, 2))}>Zoom out</Button>
    <Button size="sm" tone="ghost" onclick={() => (range = full)}>Reset</Button>
  </div>
  <Waterfall
    aria-label="Dashboard render"
    items={renderTrace}
    {range}
    defaultExpanded={["render"]}
    defaultValue="metrics"
  >
    <WaterfallHeaderRow>
      <WaterfallColumnHeader>Span</WaterfallColumnHeader>
      <WaterfallColumnHeader aria-label="Timeline">
        <WaterfallAxis>
          {#snippet children({ ticks }: WaterfallAxisState)}
            {#each ticks as tick (tick.time)}
              <WaterfallTick time={tick.time}>{tick.label}</WaterfallTick>
            {/each}
          {/snippet}
        </WaterfallAxis>
      </WaterfallColumnHeader>
    </WaterfallHeaderRow>
    {#each renderSpans as span (span.value)}
      <WaterfallRow value={span.value}>
        <WaterfallRowHeader>
          {#if span.children}
            <WaterfallIndicator><ChevronRight aria-hidden="true" /></WaterfallIndicator>
          {/if}
          {span.label}
        </WaterfallRowHeader>
        <WaterfallBar />
      </WaterfallRow>
    {/each}
  </Waterfall>
  <p class="text-sm text-muted">
    Range: <span class="font-mono text-fg">{range[0]}–{range[1]} ms</span>
  </p>
</div>
