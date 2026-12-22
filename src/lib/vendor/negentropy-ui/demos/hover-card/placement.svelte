<script lang="ts">
  import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
    HoverCardArrow,
  } from "@fractaldesign/negentropy-ui/hover-card"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let side = $state<"top" | "bottom" | "left" | "right">("bottom")
  let align = $state<"start" | "center" | "end">("center")

  const sides = ["top", "bottom", "left", "right"] as const
  const aligns = ["start", "center", "end"] as const
</script>

<div class="w-full max-w-md space-y-4">
  <div class="flex flex-wrap gap-2">
    {#each sides as value (value)}
      <Button size="sm" tone={side === value ? "solid" : "outline"} onclick={() => (side = value)}>
        {value}
      </Button>
    {/each}
  </div>
  <div class="flex flex-wrap gap-2">
    {#each aligns as value (value)}
      <Button size="sm" tone={align === value ? "solid" : "outline"} onclick={() => (align = value)}>
        {value}
      </Button>
    {/each}
  </div>
  <div class="flex justify-center py-12">
    <HoverCard>
      <HoverCardTrigger href="https://example.com/ada">@ada</HoverCardTrigger>
      <HoverCardContent {side} {align} sideOffset={8} class="w-56">
        <p class="font-semibold text-fg">{side} / {align}</p>
        <p class="text-muted">The card flips to the other side when there is no room.</p>
        <HoverCardArrow />
      </HoverCardContent>
    </HoverCard>
  </div>
</div>
