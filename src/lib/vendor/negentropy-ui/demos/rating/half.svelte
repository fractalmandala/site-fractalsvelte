<script lang="ts">
  import { Star } from "@lucide/svelte"
  import { Rating, RatingItem } from "@fractaldesign/negentropy-ui/rating"
</script>

<Rating aria-label="Rating" step={0.5} defaultValue={3.5}>
  <RatingItem>
    <Star aria-hidden="true" />
  </RatingItem>
</Rating>
