<script lang="ts">
  import {
    Carousel,
    CarouselViewport,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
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
</Carousel>
