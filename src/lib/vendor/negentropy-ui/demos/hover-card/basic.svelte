<script lang="ts">
  import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
  } from "@fractaldesign/negentropy-ui/hover-card"
  import { Avatar, AvatarFallback } from "@fractaldesign/negentropy-ui/avatar"
  import { MapPin, CalendarDays } from "@lucide/svelte"
</script>

<div class="w-full max-w-sm">
  <p class="text-sm text-muted">
    Follow
    <HoverCard>
      <HoverCardTrigger href="https://example.com/ada">@ada</HoverCardTrigger>
      <HoverCardContent>
        <div class="flex items-center gap-3">
          <Avatar class="size-10">
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <div class="min-w-0">
            <p class="font-semibold text-fg">Ada Lovelace</p>
            <p class="truncate text-xs text-faint">@ada</p>
          </div>
        </div>
        <p class="text-muted">Writes about algorithms, engines and the notes in between.</p>
        <div class="flex items-center gap-1.5 text-xs text-faint">
          <MapPin class="size-3.5" aria-hidden="true" /> London
          <CalendarDays class="ms-2 size-3.5" aria-hidden="true" /> Joined 1843
        </div>
      </HoverCardContent>
    </HoverCard>
    for notes on the analytical engine.
  </p>
</div>
