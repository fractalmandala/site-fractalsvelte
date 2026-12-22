<script lang="ts">
  import {
    Carousel,
    CarouselViewport,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
    CarouselIndicatorGroup,
    CarouselIndicator,
  } from "@fractaldesign/negentropy-ui/carousel"
  import { ChevronLeft, ChevronRight } from "@lucide/svelte"

  const slides = [
    { name: "Dunes", tone: "bg-accent-soft text-accent" },
    { name: "Forest", tone: "bg-elevated text-fg" },
    { name: "Glacier", tone: "bg-accent-soft text-accent" },
    { name: "Canyon", tone: "bg-elevated text-fg" },
    { name: "Meadow", tone: "bg-accent-soft text-accent" },
    { name: "Harbor", tone: "bg-elevated text-fg" },
  ]
</script>

<Carousel aria-label="Products" slidesPerPage={3} class="max-w-lg">
  <div class="flex items-center gap-2">
    <CarouselPrevious aria-label="Previous page"><ChevronLeft /></CarouselPrevious>
    <CarouselViewport class="flex-1">
      <CarouselContent>
        {#each slides as slide (slide.name)}
          <CarouselItem class="basis-[calc((100%_-_2rem)/3)]">
            <div class="flex aspect-square items-center justify-center rounded-lg border border-line text-sm font-medium {slide.tone}">{slide.name}</div>
          </CarouselItem>
        {/each}
      </CarouselContent>
    </CarouselViewport>
    <CarouselNext aria-label="Next page"><ChevronRight /></CarouselNext>
  </div>
  <CarouselIndicatorGroup aria-label="Choose a page">
    {#snippet children(state)}
      {#each { length: state.pageCount ?? 2 }, index (index)}
        <CarouselIndicator page={index + 1} aria-label={"Page " + (index + 1)} />
      {/each}
    {/snippet}
  </CarouselIndicatorGroup>
</Carousel>
