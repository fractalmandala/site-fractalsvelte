<script lang="ts">
  import { Star } from "@lucide/svelte"
  import { Rating, RatingItem } from "@fractaldesign/negentropy-ui/rating"
</script>

<div class="flex flex-col items-start gap-3">
  <Rating aria-label="Small rating" defaultValue={3}>
    <RatingItem size="sm"><Star aria-hidden="true" /></RatingItem>
  </Rating>
  <Rating aria-label="Medium rating" defaultValue={3}>
    <RatingItem size="md"><Star aria-hidden="true" /></RatingItem>
  </Rating>
  <Rating aria-label="Large rating" defaultValue={3}>
    <RatingItem size="lg"><Star aria-hidden="true" /></RatingItem>
  </Rating>
</div>
