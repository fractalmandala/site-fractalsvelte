<script lang="ts">
  import {
    Waterfall,
    WaterfallHeaderRow,
    WaterfallColumnHeader,
    WaterfallAxis,
    WaterfallRow,
    WaterfallRowHeader,
    WaterfallIndicator,
    WaterfallBar,
    createWaterfallController,
    visibleWaterfallRows,
    type WaterfallData,
  } from "@fractaldesign/negentropy-ui/waterfall"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { ChevronRight } from "@lucide/svelte"

  const trace: WaterfallData = [
    {
      value: "checkout",
      label: "POST /checkout",
      start: 0,
      duration: 920,
      children: [
        { value: "auth", label: "auth.verify", start: 12, duration: 64 },
        {
          value: "cart",
          label: "cart.load",
          start: 80,
          duration: 310,
          children: [
            { value: "cart-db", label: "db.query carts", start: 96, duration: 140 },
            { value: "prices", label: "pricing.quote", start: 240, duration: 136 },
          ],
        },
        {
          value: "payment",
          label: "payments.charge",
          start: 400,
          duration: 470,
          children: [
            { value: "fraud", label: "fraud.score", start: 410, duration: 120 },
            { value: "gateway", label: "gateway.capture", start: 540, duration: 310 },
          ],
        },
        { value: "email", label: "email.enqueue", start: 880, duration: 30 },
      ],
    },
  ]

  const spans = createWaterfallController()
  let expanded = $state(["checkout"])
  let selected = $state<string | null>(null)
  const rows = $derived(visibleWaterfallRows(trace, expanded))
</script>

<div class="w-full space-y-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => spans.expandAll()}>Expand all</Button>
    <Button size="sm" tone="outline" onclick={() => spans.collapseAll()}>Collapse all</Button>
    <Button size="sm" tone="ghost" onclick={() => spans.reveal("gateway")}>Reveal gateway</Button>
  </div>
  <Waterfall
    aria-label="Checkout trace"
    items={trace}
    controller={spans}
    bind:expanded
    bind:value={selected}
    format={{ style: "unit", unit: "millisecond", unitDisplay: "narrow" }}
  >
    <WaterfallHeaderRow>
      <WaterfallColumnHeader>Span</WaterfallColumnHeader>
      <WaterfallColumnHeader aria-label="Timeline"><WaterfallAxis /></WaterfallColumnHeader>
    </WaterfallHeaderRow>
    {#each rows as { item } (item.value)}
      <WaterfallRow value={item.value}>
        <WaterfallRowHeader>
          {#if item.children}
            <WaterfallIndicator><ChevronRight aria-hidden="true" /></WaterfallIndicator>
          {/if}
          {item.label}
        </WaterfallRowHeader>
        <WaterfallBar />
      </WaterfallRow>
    {/each}
  </Waterfall>
  <p class="text-sm text-muted">
    Selected: <span class="font-mono text-fg">{selected ?? "none"}</span>
  </p>
</div>
