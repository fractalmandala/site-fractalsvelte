<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ImageCropperBasic from "../../demos/image-cropper/basic.svelte"
  import imageCropperBasicRaw from "../../demos/image-cropper/basic.svelte?raw"
  import ImageCropperAspectRatioAndFlip from "../../demos/image-cropper/aspect-ratio-and-flip.svelte"
  import imageCropperAspectRatioAndFlipRaw from "../../demos/image-cropper/aspect-ratio-and-flip.svelte?raw"
  import ImageCropperAvatarEditor from "../../demos/image-cropper/avatar-editor.svelte"
  import imageCropperAvatarEditorRaw from "../../demos/image-cropper/avatar-editor.svelte?raw"
  import ImageCropperControlled from "../../demos/image-cropper/controlled.svelte"
  import imageCropperControlledRaw from "../../demos/image-cropper/controlled.svelte?raw"
  import ImageCropperDisabled from "../../demos/image-cropper/disabled.svelte"
  import imageCropperDisabledRaw from "../../demos/image-cropper/disabled.svelte?raw"
  import {
    modeRows,
    shapeRows,
    stateAttrRows,
    rootRows,
    cropRows,
    partRows,
    handleRows,
    controlRows,
    reExportRows,
  } from "../data/image-cropper"

  const installCode = `import {
  ImageCropper, ImageCropperViewport, ImageCropperImage,
  ImageCropperSelection, ImageCropperHandle,
} from "@fractaldesign/negentropy-ui/image-cropper"`

  const usageCode = `<script lang="ts">
  import {
    ImageCropper, ImageCropperViewport, ImageCropperImage,
    ImageCropperSelection, ImageCropperHandle,
  } from "@fractaldesign/negentropy-ui/image-cropper"

  const svg = \`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#e5e5e5"/><circle cx="460" cy="150" r="56" fill="#fafafa"/><path d="M0 280 120 170l110 100 120-130 130 125 90-60 70 40v175H0z" fill="#a3a3a3"/><path d="M0 330l160-80 120 70 150-80 210 85v95H0z" fill="#525252"/><path d="M0 380q160-35 320-10t320-5v55H0z" fill="#262626"/></svg>\`
  const photo = \`data:image/svg+xml,\${encodeURIComponent(svg)}\`
<\/script>

<ImageCropper aria-label="Cover photo" src={photo} aspectRatio={3}>
  <ImageCropperViewport>
    <ImageCropperImage alt="Mountains at sunset" />
    <ImageCropperSelection>
      <ImageCropperHandle position="nw" />
      <ImageCropperHandle position="se" />
    </ImageCropperSelection>
  </ImageCropperViewport>
</ImageCropper>`
</script>

<DemoShow
  title="Basic"
  description="Drag the selection or one of its eight handles, then press Crop. Tab to the selection and use the arrow keys, with Shift to move further."
  source={imageCropperBasicRaw}
  component={ImageCropperBasic}
/>

<Section id="installation" title="Installation">

Image Cropper is part of Negentropy UI and wraps
`@ui-sdk/svelte/image-cropper`. Install and import the parts from the npm
package:

<CodeBlock code={installCode} lang="ts" />

The viewport, image and selection are needed; the grid, handles, zoom, rotate
and flip are optional. `cropImage` is re-exported here so a crop can be turned
into a file.

</Section>

<Section id="usage" title="Usage">

Give the cropper its image with `src` — an object URL for a picked file, or a
data URI — and name it with `aria-label`. Until the image loads the root has
`data-loading` and `aria-busy`, and the selection is hidden. The crop then
starts in the middle at `aspectRatio`, four fifths as large as the image
allows, unless you pass `defaultCrop`.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Aspect ratio and flip"
  description="Changing the ratio fits the crop about its middle. Without one the crop is free, and Shift while dragging a handle keeps its current ratio."
  source={imageCropperAspectRatioAndFlipRaw}
  component={ImageCropperAspectRatioAndFlip}
/>

<DemoShow
  title="Avatar editor"
  description="mode='frame' keeps the selection still: drag to pan the image, scroll or pinch to zoom. shape='circle' rounds it, and cropImage takes the same shape."
  source={imageCropperAvatarEditorRaw}
  component={ImageCropperAvatarEditor}
/>

<DemoShow
  title="Controlled"
  description="bind:crop holds the crop in image pixels, and a controller zooms or rotates from anywhere."
  source={imageCropperControlledRaw}
  component={ImageCropperControlled}
/>

</Section>

<Section id="variants" title="Variants">

Combine `mode` and `shape`; state arrives as data attributes for styling.

<DemoShow
  title="Disabled"
  description="The selection and handles can't be focused or dragged, and the zoom and buttons are disabled."
  source={imageCropperDisabledRaw}
  component={ImageCropperDisabled}
/>

<PropsTable caption="mode" rows={modeRows} />

<PropsTable caption="shape" rows={shapeRows} />

<PropsTable caption="State attributes for styling" rows={stateAttrRows} />

</Section>

<Section id="api" title="API reference">

Every part forwards all HTML attributes plus the ui-sdk `render` and
`children` snippets, which receive that part's state.

<PropsTable caption="ImageCropper (root)" rows={rootRows} />

<PropsTable caption="ImageCrop" rows={cropRows} />

<PropsTable caption="ImageCropperViewport / ImageCropperImage / ImageCropperSelection / ImageCropperGrid" rows={partRows} />

<PropsTable caption="ImageCropperHandle" rows={handleRows} />

<PropsTable caption="ImageCropperZoom / ImageCropperRotate / ImageCropperFlip" rows={controlRows} />

<PropsTable caption="Re-exports" rows={reExportRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- No WAI-ARIA pattern covers an image cropper, so it's built from ones that do: the cropper is a `group`, and the selection and each handle follow the slider pattern, saying the crop in words like "300 by 300 pixels, at 50, 0".
- The zoom is a native range input that says its level, like "125%". The selection, handles and zoom are named in English by default; pass `aria-label` to name them in another language.
- **Arrow keys** move the selection, or on a handle move its edges. **Shift** with an arrow moves ten times as far.
- **Plus/Minus** zoom in or out about the crop's middle; **R** turns the image a quarter clockwise, or back with Shift.
- **Escape** during a drag puts the crop back where the drag started.
- Each key press commits, like the end of a drag. While the image loads the root is `aria-busy` and nothing can change.
- Give the cropper an `aria-label` and the image an `alt`.

</Section>
