<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import RatingBasic from "../../demos/rating/basic.svelte"
  import ratingBasicRaw from "../../demos/rating/basic.svelte?raw"
  import RatingHalf from "../../demos/rating/half.svelte"
  import ratingHalfRaw from "../../demos/rating/half.svelte?raw"
  import RatingControlled from "../../demos/rating/controlled.svelte"
  import ratingControlledRaw from "../../demos/rating/controlled.svelte?raw"
  import RatingReadonly from "../../demos/rating/readonly.svelte"
  import ratingReadonlyRaw from "../../demos/rating/readonly.svelte?raw"
  import RatingSizes from "../../demos/rating/sizes.svelte"
  import ratingSizesRaw from "../../demos/rating/sizes.svelte?raw"
  import { sizeRows, rootRows, itemRows } from "../data/rating"

  const installCode = `import { Rating, RatingItem } from "@fractaldesign/negentropy-ui/rating"`

  const usageCode = `<script lang="ts">
  import { Star } from "@lucide/svelte"
  import { Rating, RatingItem } from "@fractaldesign/negentropy-ui/rating"
<\/script>

<Rating aria-label="Rating" defaultValue={3}>
  <RatingItem>
    <Star aria-hidden="true" />
  </RatingItem>
</Rating>`
</script>

<DemoShow
  title="Basic"
  description="Choose a star, then use the arrow keys to change the score."
  source={ratingBasicRaw}
  component={RatingBasic}
/>

<Section id="installation" title="Installation">

Rating is part of Negentropy UI and wraps `@ui-sdk/svelte/rating`. Install and import
the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The behavior comes from `@ui-sdk/core`, installed alongside `@ui-sdk/svelte`.
`createRatingController` is re-exported for setting the score from anywhere.

</Section>

<Section id="usage" title="Usage">

Put one `RatingItem` inside the root with your icon in it — the root renders its
content once per star. The item paints the icon up to `--rating-fill` with a gradient
behind a star-shaped mask, so half stars and averages fill partially. Name the rating
with `aria-label` or a Field label.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Half stars"
  description="step={0.5} splits each star in two; each half is its own radio."
  source={ratingHalfRaw}
  component={RatingHalf}
/>

<DemoShow
  title="Controlled"
  description="bind:value controls the score; Clear writes null from outside."
  source={ratingControlledRaw}
  component={RatingControlled}
/>

<DemoShow
  title="Read-only"
  description="Any score shows, like an average of 4.2; the rating becomes one image for screen readers."
  source={ratingReadonlyRaw}
  component={RatingReadonly}
/>

<DemoShow
  title="Sizes"
  description="size on RatingItem scales the icon; the fill mask follows."
  source={ratingSizesRaw}
  component={RatingSizes}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="RatingItem size" rows={sizeRows} />

State attributes on each star: `data-filled` (whole), `data-partial` (the score ends
partway through), `data-checked` (the score ends in this star), `data-highlighted`
(pointer preview), `data-disabled` and `data-readonly`. The root carries
`data-disabled`, `data-readonly` and `data-required`.

`--rating-fill` on each item goes from 0 to 1: how much of the star the shown score
covers. The wrapper paints it with a gradient masked by the star shape; the preview
recolors the fill via `data-highlighted`. In right-to-left the gradient fills from the
right.

</Section>

<Section id="api" title="API reference">

Every part forwards native HTML attributes plus its `render` and `children` snippets,
which receive the part's state.

<PropsTable caption="Rating (root)" rows={rootRows} />

<PropsTable caption="RatingItem" rows={itemRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- A rating is a radio group following the WAI-ARIA radio group pattern: each star holds a `role="radio"` button per score it can pick, plus a hidden native radio for forms. One tab stop for the whole group.
- **Tab** enters on the checked star, or the first one; **arrow keys** move and check the next or previous score, stopping at the ends unless `loop` is set.
- **Space** checks the focused star, or clears it when checked and `deselectable`; **Enter** submits its form.
- Hide icons with `aria-hidden` — each radio is already named by `getValueLabel`, like "2.5 stars".
- A read-only rating has the `img` role instead; name it with `getValueLabel` so the name includes the score. An `aria-label` would replace it.
- Touch has no hover preview: a tap picks the score at once. Pointer preview recolors stars with `data-highlighted` and restores the score on leave.

</Section>
