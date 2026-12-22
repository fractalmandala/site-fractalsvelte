<script lang="ts">
  import { onDestroy } from "svelte"
  import {
    ImageCropper,
    ImageCropperViewport,
    ImageCropperImage,
    ImageCropperSelection,
    ImageCropperGrid,
    ImageCropperHandle,
    cropImage,
    type ImageCrop,
  } from "@fractaldesign/negentropy-ui/image-cropper"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#e5e5e5"/><circle cx="460" cy="150" r="56" fill="#fafafa"/><path d="M0 280 120 170l110 100 120-130 130 125 90-60 70 40v175H0z" fill="#a3a3a3"/><path d="M0 330l160-80 120 70 150-80 210 85v95H0z" fill="#525252"/><path d="M0 380q160-35 320-10t320-5v55H0z" fill="#262626"/></svg>`
  const photo = `data:image/svg+xml,${encodeURIComponent(svg)}`

  const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const

  let crop = $state<ImageCrop>()
  let result = $state<string>()

  async function save() {
    if (!crop) return
    const file = await cropImage(photo, crop)
    if (result) URL.revokeObjectURL(result)
    result = URL.createObjectURL(file)
  }

  onDestroy(() => {
    if (result) URL.revokeObjectURL(result)
  })
</script>

<div class="flex w-full max-w-md flex-col items-center gap-3">
  <Button size="sm" onclick={save}>Crop</Button>
  <ImageCropper bind:crop aria-label="Photo" src={photo} minWidth={64} minHeight={64}>
    <ImageCropperViewport>
      <ImageCropperImage alt="Mountains at sunset" />
      <ImageCropperSelection>
        <ImageCropperGrid />
        {#each handles as position (position)}
          <ImageCropperHandle {position} />
        {/each}
      </ImageCropperSelection>
    </ImageCropperViewport>
  </ImageCropper>
  <div class="flex h-28 w-full items-center justify-center rounded-lg border border-line bg-elevated p-2">
    {#if result}
      <img src={result} alt="Your crop" class="max-h-full max-w-full rounded-md" />
    {:else}
      <span class="text-sm text-faint">Your crop appears here</span>
    {/if}
  </div>
</div>
