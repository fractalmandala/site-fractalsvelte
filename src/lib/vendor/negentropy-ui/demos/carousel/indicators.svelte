<script lang="ts">
  import {
    Carousel,
    CarouselViewport,
    CarouselContent,
    CarouselItem,
    CarouselIndicatorGroup,
    CarouselIndicator,
  } from "@fractaldesign/negentropy-ui/carousel"

  const slides = [
    { name: "Dunes", tone: "bg-accent-soft text-accent" },
    { name: "Forest", tone: "bg-elevated text-fg" },
    { name: "Glacier", tone: "bg-accent-soft text-accent" },
    { name: "Canyon", tone: "bg-elevated text-fg" },
    { name: "Meadow", tone: "bg-accent-soft text-accent" },
    { name: "Harbor", tone: "bg-elevated text-fg" },
  ]
</script>

<Carousel aria-label="Photos" class="max-w-md">
  <CarouselViewport>
    <CarouselContent>
      {#each slides as slide (slide.name)}
        <CarouselItem>
          <div class="flex aspect-[4/3] items-center justify-center rounded-lg border border-line text-sm font-medium {slide.tone}">{slide.name}</div>
        </CarouselItem>
      {/each}
    </CarouselContent>
  </CarouselViewport>
  <CarouselIndicatorGroup aria-label="Choose a photo">
    {#each slides as slide, index (slide.name)}
      <CarouselIndicator page={index + 1} aria-label={slide.name} />
    {/each}
  </CarouselIndicatorGroup>
</Carousel>
