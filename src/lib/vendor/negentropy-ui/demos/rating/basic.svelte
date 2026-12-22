<script lang="ts">
  import { Star } from "@lucide/svelte"
  import { Rating, RatingItem } from "@fractaldesign/negentropy-ui/rating"
</script>

<Rating aria-label="Rating" defaultValue={3}>
  <RatingItem>
    <Star aria-hidden="true" />
  </RatingItem>
</Rating>
