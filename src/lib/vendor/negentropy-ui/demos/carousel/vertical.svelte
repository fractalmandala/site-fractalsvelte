<script lang="ts">
  import {
    Carousel,
    CarouselViewport,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
  } from "@fractaldesign/negentropy-ui/carousel"
  import { ChevronUp, ChevronDown } from "@lucide/svelte"

  const slides = [
    { name: "Dunes", tone: "bg-accent-soft text-accent" },
    { name: "Forest", tone: "bg-elevated text-fg" },
    { name: "Glacier", tone: "bg-accent-soft text-accent" },
    { name: "Canyon", tone: "bg-elevated text-fg" },
    { name: "Meadow", tone: "bg-accent-soft text-accent" },
    { name: "Harbor", tone: "bg-elevated text-fg" },
  ]
</script>

<Carousel aria-label="Featured" orientation="vertical" class="max-w-xs">
  <CarouselViewport>
    <CarouselContent>
      {#each slides as slide (slide.name)}
        <CarouselItem>
          <div class="flex h-full items-center justify-center rounded-lg border border-line text-sm font-medium {slide.tone}">{slide.name}</div>
        </CarouselItem>
      {/each}
    </CarouselContent>
  </CarouselViewport>
  <div class="flex items-center justify-center gap-2">
    <CarouselPrevious aria-label="Previous slide"><ChevronUp /></CarouselPrevious>
    <CarouselNext aria-label="Next slide"><ChevronDown /></CarouselNext>
  </div>
</Carousel>
