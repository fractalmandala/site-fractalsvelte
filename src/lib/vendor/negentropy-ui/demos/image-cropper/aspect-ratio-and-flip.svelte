<script lang="ts">
  import {
    ImageCropper,
    ImageCropperViewport,
    ImageCropperImage,
    ImageCropperSelection,
    ImageCropperGrid,
    ImageCropperHandle,
    ImageCropperFlip,
  } from "@fractaldesign/negentropy-ui/image-cropper"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { FlipHorizontal, FlipVertical } from "@lucide/svelte"

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#e5e5e5"/><circle cx="460" cy="150" r="56" fill="#fafafa"/><path d="M0 280 120 170l110 100 120-130 130 125 90-60 70 40v175H0z" fill="#a3a3a3"/><path d="M0 330l160-80 120 70 150-80 210 85v95H0z" fill="#525252"/><path d="M0 380q160-35 320-10t320-5v55H0z" fill="#262626"/></svg>`
  const photo = `data:image/svg+xml,${encodeURIComponent(svg)}`

  const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const

  const ratios = [
    { label: "Free", value: undefined },
    { label: "Square", value: 1 },
    { label: "4:3", value: 4 / 3 },
    { label: "16:9", value: 16 / 9 },
  ]

  let aspectRatio = $state<number>()
</script>

<div class="flex w-full max-w-md flex-col items-center gap-3">
  <div class="flex flex-wrap justify-center gap-2">
    {#each ratios as ratio (ratio.label)}
      <Button
        size="sm"
        tone="outline"
        aria-pressed={aspectRatio === ratio.value}
        onclick={() => (aspectRatio = ratio.value)}
      >
        {ratio.label}
      </Button>
    {/each}
  </div>
  <ImageCropper aria-label="Photo" src={photo} {aspectRatio} minWidth={64} minHeight={64}>
    <ImageCropperViewport>
      <ImageCropperImage alt="Mountains at sunset" />
      <ImageCropperSelection>
        <ImageCropperGrid />
        {#each handles as position (position)}
          <ImageCropperHandle {position} />
        {/each}
      </ImageCropperSelection>
    </ImageCropperViewport>
    <div class="flex gap-2">
      <ImageCropperFlip><FlipHorizontal aria-hidden="true" /> Flip</ImageCropperFlip>
      <ImageCropperFlip direction="vertical"><FlipVertical aria-hidden="true" /> Flip Vertically</ImageCropperFlip>
    </div>
  </ImageCropper>
</div>
