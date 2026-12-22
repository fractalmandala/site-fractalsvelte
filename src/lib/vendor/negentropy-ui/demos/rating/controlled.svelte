<script lang="ts">
  import { Star } from "@lucide/svelte"
  import { Rating, RatingItem } from "@fractaldesign/negentropy-ui/rating"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let value = $state<number | null>(4)
</script>

<div class="space-y-3">
  <div class="flex items-center gap-3">
    <Button size="sm" tone="outline" onclick={() => (value = null)}>Clear</Button>
    <span class="text-sm text-muted">Score: {value ?? "none"}</span>
  </div>
  <Rating aria-label="Rating" bind:value>
    <RatingItem>
      <Star aria-hidden="true" />
    </RatingItem>
  </Rating>
</div>
