<script lang="ts">
  import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
    createHoverCardController,
  } from "@fractaldesign/negentropy-ui/hover-card"
  import { Avatar, AvatarFallback } from "@fractaldesign/negentropy-ui/avatar"
  import { Link as LinkIcon } from "@lucide/svelte"

  type Author = { name: string; handle: string; bio: string; joined: string }

  const controller = createHoverCardController<Author>()
  const authors: Author[] = [
    { name: "Ada Lovelace", handle: "ada", bio: "Algorithms, engines and the notes in between.", joined: "Joined 1843" },
    { name: "Grace Hopper", handle: "grace", bio: "Compilers, cobol and the first bug.", joined: "Joined 1944" },
    { name: "Alan Turing", handle: "alan", bio: "Machines that think, and how to tell.", joined: "Joined 1936" },
  ]
</script>

<div class="w-full max-w-md space-y-4">
  <p class="text-sm text-muted">
    {#each authors as author, index (author.handle)}
      {#if index > 0}<span class="text-faint"> · </span>{/if}
      <HoverCardTrigger {controller} payload={author} href={`https://example.com/${author.handle}`}>
        @{author.handle}
      </HoverCardTrigger>
    {/each}
  </p>
  <HoverCard {controller}>
    <HoverCardContent class="w-72">
      {#snippet children(state)}
        {@const author = state.payload as Author | undefined}
        {#if author}
          <div class="flex items-center gap-3">
            <Avatar class="size-9">
              <AvatarFallback>{author.name.split(" ").map((part) => part[0]).join("")}</AvatarFallback>
            </Avatar>
            <div class="min-w-0">
              <p class="font-semibold text-fg">{author.name}</p>
              <p class="truncate text-xs text-faint">@{author.handle}</p>
            </div>
          </div>
          <p class="text-muted">{author.bio}</p>
          <div class="flex items-center gap-1.5 text-xs text-faint">
            <LinkIcon class="size-3.5" aria-hidden="true" /> example.com/{author.handle}
          </div>
          <p class="text-xs text-faint">{author.joined}</p>
        {/if}
      {/snippet}
    </HoverCardContent>
  </HoverCard>
  <p class="text-xs text-faint">
    Moving between the links takes the open card over without closing it, which fires
    onPayloadChange rather than onOpenChange.
  </p>
</div>
