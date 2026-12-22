<script lang="ts">
  import { Star } from "@lucide/svelte"
  import { Rating, RatingItem } from "@fractaldesign/negentropy-ui/rating"
</script>

<Rating
  value={4.2}
  readOnly
  getValueLabel={(value, max) => `Rated ${value} out of ${max}`}
>
  <RatingItem>
    <Star aria-hidden="true" />
  </RatingItem>
</Rating>
