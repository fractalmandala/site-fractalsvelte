<script lang="ts">
  import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
  } from "@fractaldesign/negentropy-ui/hover-card"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let open = $state(false)
</script>

<div class="w-full max-w-sm space-y-4">
  <Button size="sm" tone="outline" onclick={() => (open = !open)}>
    {open ? "Close" : "Open"} the card
  </Button>
  <div class="flex justify-center py-8">
    <HoverCard bind:open delay={200} closeDelay={400}>
      <HoverCardTrigger href="https://example.com/ada">@ada</HoverCardTrigger>
      <HoverCardContent>
        <p class="font-semibold text-fg">Controlled</p>
        <p class="text-muted">
          bind:open drives the card from outside; hover and focus still work, and Escape closes it.
        </p>
      </HoverCardContent>
    </HoverCard>
  </div>
  <p class="text-xs text-faint">Open: {open}</p>
</div>
