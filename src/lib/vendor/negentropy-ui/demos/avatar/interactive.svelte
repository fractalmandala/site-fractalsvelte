<script lang="ts">
  import { Avatar, AvatarImage, AvatarFallback } from "@fractaldesign/negentropy-ui/avatar"

  const ada =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="seagreen"/><text x="48" y="62" text-anchor="middle" font-family="sans-serif" font-size="36" fill="white">AL</text></svg>',
    )

  let opened = $state("")
</script>

<div class="flex flex-col items-center gap-3">
  <Avatar class="cursor-pointer" onclick={() => (opened = "Ada Lovelace")}>
    {#snippet render({ props, state, children })}
      <button {...props} type="button" aria-label="Open Ada Lovelace's profile">
        {@render children?.(state)}
      </button>
    {/snippet}
    <AvatarImage src={ada} alt="" />
    <AvatarFallback aria-hidden="true">AL</AvatarFallback>
  </Avatar>
  <p class="text-xs text-muted">{opened ? "Opened " + opened : "No profile opened yet"}</p>
</div>
