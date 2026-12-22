<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import CarouselBasic from "../../demos/carousel/basic.svelte"
  import carouselBasicRaw from "../../demos/carousel/basic.svelte?raw"
  import CarouselIndicators from "../../demos/carousel/indicators.svelte"
  import carouselIndicatorsRaw from "../../demos/carousel/indicators.svelte?raw"
  import CarouselControlled from "../../demos/carousel/controlled.svelte"
  import carouselControlledRaw from "../../demos/carousel/controlled.svelte?raw"
  import CarouselThreeSlidesToAPage from "../../demos/carousel/three-slides-to-a-page.svelte"
  import carouselThreeSlidesToAPageRaw from "../../demos/carousel/three-slides-to-a-page.svelte?raw"
  import CarouselVertical from "../../demos/carousel/vertical.svelte"
  import carouselVerticalRaw from "../../demos/carousel/vertical.svelte?raw"
  import CarouselAutoplayAndLoop from "../../demos/carousel/autoplay-and-loop.svelte"
  import carouselAutoplayAndLoopRaw from "../../demos/carousel/autoplay-and-loop.svelte?raw"
  import {
    stepVariantRows,
    orientationRows,
    cssVarRows,
    rootRows,
    trackRows,
    stepRows,
    indicatorRows,
    playToggleRows,
  } from "../data/carousel"

  const installCode = `import {
  Carousel, CarouselViewport, CarouselContent, CarouselItem,
  CarouselPrevious, CarouselNext, CarouselIndicatorGroup,
  CarouselIndicator, CarouselPlayToggle,
} from "@fractaldesign/negentropy-ui/carousel"`

  const usageCode = `<script lang="ts">
  import { ChevronLeft, ChevronRight } from "@lucide/svelte"
  import {
    Carousel, CarouselViewport, CarouselContent, CarouselItem,
    CarouselPrevious, CarouselNext,
  } from "@fractaldesign/negentropy-ui/carousel"

  const slides = [
    { name: "Dunes", tone: "bg-accent-soft text-accent" },
    { name: "Forest", tone: "bg-elevated text-fg" },
    { name: "Glacier", tone: "bg-accent-soft text-accent" },
    { name: "Canyon", tone: "bg-elevated text-fg" },
    { name: "Meadow", tone: "bg-accent-soft text-accent" },
    { name: "Harbor", tone: "bg-elevated text-fg" },
  ]
<\/script>

<Carousel aria-label="Featured" class="max-w-md">
  <div class="flex items-center gap-2">
    <CarouselPrevious aria-label="Previous slide"><ChevronLeft /></CarouselPrevious>
    <CarouselViewport class="flex-1">
      <CarouselContent>
        {#each slides as slide (slide.name)}
          <CarouselItem>
            <div class="flex aspect-[4/3] items-center justify-center rounded-lg border border-line text-sm font-medium {slide.tone}">{slide.name}</div>
          </CarouselItem>
        {/each}
      </CarouselContent>
    </CarouselViewport>
    <CarouselNext aria-label="Next slide"><ChevronRight /></CarouselNext>
  </div>
</Carousel>`
</script>

<DemoShow
  title="Basic"
  description="Use Previous and Next, swipe the slides, or focus the viewport and press the arrow keys."
  source={carouselBasicRaw}
  component={CarouselBasic}
/>

<Section id="installation" title="Installation">

Carousel is part of Negentropy UI and wraps `@ui-sdk/svelte/carousel`. Install
and import the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`. Touch, trackpads and wheels scroll the viewport natively
with CSS scroll snap, so paging works before JavaScript loads.

</Section>

<Section id="usage" title="Usage">

Slides go in `CarouselContent`, inside `CarouselViewport`. Name the carousel
with `aria-label`, and give icon-only controls one too. The wrappers carry the
layout: the viewport scrolls and snaps, the content is a flex row with a gap,
and each slide is `basis-full` — one slide to a view.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Indicators"
  description="One indicator per slide. They are a tablist: arrows move between them and show their page."
  source={carouselIndicatorsRaw}
  component={CarouselIndicators}
/>

<DemoShow
  title="Controlled"
  description="bind:page controls the page from outside, from 1. Every change carries a reason."
  source={carouselControlledRaw}
  component={CarouselControlled}
/>

<DemoShow
  title="Three slides to a page"
  description="slidesPerPage moves three at a time. Take the content's gaps out of each slide's basis."
  source={carouselThreeSlidesToAPageRaw}
  component={CarouselThreeSlidesToAPage}
/>

<DemoShow
  title="Vertical"
  description="orientation='vertical' scrolls up and down; the viewport gets a height and Up/Down page it."
  source={carouselVerticalRaw}
  component={CarouselVertical}
/>

<DemoShow
  title="Autoplay and loop"
  description="defaultPlaying rotates every interval ms and loop wraps past the last slide. Hover pauses it; keyboard focus inside stops it. The bar follows --carousel-progress."
  source={carouselAutoplayAndLoopRaw}
  component={CarouselAutoplayAndLoop}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="CarouselPrevious / CarouselNext variant" rows={stepVariantRows} />

<PropsTable caption="Carousel orientation and align" rows={orientationRows} />

Slide sizing lives on `CarouselItem`: it is `basis-full` by default, so
override it for more than one to a view —
`basis-[calc((100%_-_2rem)/3)]` for three with the content's `gap-4`. State
attributes: `data-active` and `data-in-view` on slides, `data-disabled` on
Previous and Next, `data-selected` on the current indicator, `data-dragging`
on the viewport, and `data-playing` / `data-paused` on the root and play
toggle.

<PropsTable caption="CSS variables on the root" rows={cssVarRows} />

</Section>

<Section id="api" title="API reference">

Every part forwards all HTML attributes plus the ui-sdk `render` and
`children` snippets, which receive that part's state.

<PropsTable caption="Carousel (root)" rows={rootRows} />

<PropsTable caption="CarouselViewport / CarouselContent / CarouselItem" rows={trackRows} />

<PropsTable caption="CarouselPrevious / CarouselNext" rows={stepRows} />

<PropsTable caption="CarouselIndicatorGroup / CarouselIndicator" rows={indicatorRows} />

<PropsTable caption="CarouselPlayToggle" rows={playToggleRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA carousel pattern: a named region described as a carousel, slides as groups labelled by position ("2 of 6"), Previous and Next that control the slides, a rotation control, and indicators as a tablist.
- **Tab** reaches the play toggle, controls in slides that are in view, Previous, Next and the current indicator. Slides less than half in view are `inert` and hidden from screen readers.
- In the viewport, **ArrowRight/ArrowLeft** page next and previous (**ArrowDown/ArrowUp** when vertical), and **Home/End** jump to the first and last page. Left and right swap in right-to-left text.
- In the indicators, the arrow keys move to the next or previous indicator and show its page; the group is one tab stop, on the current page.
- **Enter** and **Space** press Previous, Next, an indicator or the play toggle. Fields inside slides keep their own arrow keys for the caret.
- When arrow keys page away from a slide that holds focus, focus moves to the slide that comes in. Previous and Next stay focusable at the ends with `aria-disabled`, so focus never drops to the page.
- Rotation stops when keyboard focus moves in and does not restart until the user asks; it pauses while hovered, while the tab is hidden, while scrolled out of view and while a finger is down. Paging yourself stops it.
- The slides are a polite live region only while not rotating, so screen readers are not interrupted every few seconds. Rotation never starts on its own under `prefers-reduced-motion`, and reduced motion pages without animating.

</Section>
