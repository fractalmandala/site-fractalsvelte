<script lang="ts">
  import {
    Carousel,
    CarouselViewport,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
  } from "@fractaldesign/negentropy-ui/carousel"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { ChevronLeft, ChevronRight } from "@lucide/svelte"

  const slides = [
    { name: "Dunes", tone: "bg-accent-soft text-accent" },
    { name: "Forest", tone: "bg-elevated text-fg" },
    { name: "Glacier", tone: "bg-accent-soft text-accent" },
    { name: "Canyon", tone: "bg-elevated text-fg" },
    { name: "Meadow", tone: "bg-accent-soft text-accent" },
    { name: "Harbor", tone: "bg-elevated text-fg" },
  ]

  let page = $state(1)
  let reason = $state("")
</script>

<div class="w-full max-w-md space-y-3">
  <div class="flex items-center justify-center gap-2">
    <Button size="sm" tone="outline" onclick={() => (page = 1)}>First</Button>
    <Button size="sm" tone="outline" onclick={() => (page = 3)}>Third</Button>
    <Button size="sm" tone="outline" onclick={() => (page = slides.length)}>Last</Button>
  </div>
  <Carousel
    bind:page
    aria-label="Featured"
    onPageChange={(next, details) => (reason = details.reason)}
  >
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
  <p class="text-center font-mono text-xs text-muted">page {page} · {reason || "no change yet"}</p>
</div>
