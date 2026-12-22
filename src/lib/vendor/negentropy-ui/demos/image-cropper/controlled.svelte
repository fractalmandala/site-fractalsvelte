<script lang="ts">
  import {
    ImageCropper,
    ImageCropperViewport,
    ImageCropperImage,
    ImageCropperSelection,
    ImageCropperGrid,
    ImageCropperHandle,
    createImageCropperController,
    type ImageCrop,
  } from "@fractaldesign/negentropy-ui/image-cropper"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#e5e5e5"/><circle cx="460" cy="150" r="56" fill="#fafafa"/><path d="M0 280 120 170l110 100 120-130 130 125 90-60 70 40v175H0z" fill="#a3a3a3"/><path d="M0 330l160-80 120 70 150-80 210 85v95H0z" fill="#525252"/><path d="M0 380q160-35 320-10t320-5v55H0z" fill="#262626"/></svg>`
  const photo = `data:image/svg+xml,${encodeURIComponent(svg)}`

  const controller = createImageCropperController()
  let crop = $state<ImageCrop>()
</script>

<div class="flex w-full max-w-md flex-col items-center gap-3">
  <div class="flex flex-wrap justify-center gap-2">
    <Button size="sm" tone="outline" onclick={() => controller.setZoom(2)}>Zoom In</Button>
    <Button size="sm" tone="outline" onclick={() => controller.setZoom(1)}>Reset Zoom</Button>
    <Button size="sm" tone="outline" onclick={() => controller.rotate()}>Rotate</Button>
  </div>
  <ImageCropper bind:crop aria-label="Photo" src={photo} {controller} maxZoom={4}>
    <ImageCropperViewport>
      <ImageCropperImage alt="Mountains at sunset" />
      <ImageCropperSelection>
        <ImageCropperGrid />
        <ImageCropperHandle position="se" />
      </ImageCropperSelection>
    </ImageCropperViewport>
  </ImageCropper>
  <p class="font-mono text-xs text-muted">
    {crop
      ? `${Math.round(crop.width)} × ${Math.round(crop.height)} at ${Math.round(crop.x)}, ${Math.round(crop.y)} · ${crop.rotation}°`
      : "loading"}
  </p>
</div>
