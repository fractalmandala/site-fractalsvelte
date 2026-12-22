<script lang="ts">
  import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
    HoverCardArrow,
  } from "@fractaldesign/negentropy-ui/hover-card"
</script>

<div class="flex w-full max-w-sm justify-center py-10">
  <HoverCard>
    <HoverCardTrigger href="https://example.com/ada">@ada</HoverCardTrigger>
    <HoverCardContent side="top" class="w-64">
      <p class="font-semibold text-fg">Ada Lovelace</p>
      <p class="text-muted">
        Move the pointer from the link into the card and it stays open. Leave both and it closes
        after the close delay.
      </p>
      <HoverCardArrow />
    </HoverCardContent>
  </HoverCard>
</div>
