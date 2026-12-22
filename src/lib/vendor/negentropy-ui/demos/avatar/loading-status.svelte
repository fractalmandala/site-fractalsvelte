<script lang="ts">
  import { Avatar, AvatarImage, AvatarFallback, type AvatarLoadingStatus } from "@fractaldesign/negentropy-ui/avatar"

  let status = $state<AvatarLoadingStatus>("idle")
  const missing = "data:image/png;base64,broken"
</script>

<div class="flex flex-col items-center gap-3">
  <Avatar onLoadingStatusChange={(next) => (status = next)}>
    <AvatarImage src={missing} alt="Ada Lovelace" />
    <AvatarFallback>
      {#snippet children(state)}
        {state.loadingStatus === "error" ? "?" : "AL"}
      {/snippet}
    </AvatarFallback>
  </Avatar>
  <p class="font-mono text-xs text-muted">loadingStatus: {status}</p>
</div>
