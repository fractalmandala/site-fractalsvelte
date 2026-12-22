<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import AvatarBasic from "../../demos/avatar/basic.svelte"
  import avatarBasicRaw from "../../demos/avatar/basic.svelte?raw"
  import AvatarSizes from "../../demos/avatar/sizes.svelte"
  import avatarSizesRaw from "../../demos/avatar/sizes.svelte?raw"
  import AvatarLoadingStatusDemo from "../../demos/avatar/loading-status.svelte"
  import avatarLoadingStatusRaw from "../../demos/avatar/loading-status.svelte?raw"
  import AvatarFallbackDelay from "../../demos/avatar/fallback-delay.svelte"
  import avatarFallbackDelayRaw from "../../demos/avatar/fallback-delay.svelte?raw"
  import AvatarInteractive from "../../demos/avatar/interactive.svelte"
  import avatarInteractiveRaw from "../../demos/avatar/interactive.svelte?raw"
  import { sizeRows, loadingStatusRows, rootRows, imageRows, fallbackRows } from "../data/avatar"

  const installCode = `import { Avatar, AvatarImage, AvatarFallback } from "@fractaldesign/negentropy-ui/avatar"`

  const usageCode = `<script lang="ts">
  import { Avatar, AvatarImage, AvatarFallback } from "@fractaldesign/negentropy-ui/avatar"

  const ada =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="seagreen"/><text x="48" y="62" text-anchor="middle" font-family="sans-serif" font-size="36" fill="white">AL</text></svg>',
    )
<\/script>

<Avatar>
  <AvatarImage src={ada} alt="Ada Lovelace" />
  <AvatarFallback>AL</AvatarFallback>
</Avatar>`
</script>

<DemoShow
  title="Basic"
  description="The image replaces the initials once it loads."
  source={avatarBasicRaw}
  component={AvatarBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/avatar`.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Put the image and the fallback inside the root. The fallback shows until the
image loads and stays if it fails. The demos use an inline SVG data URI as a
local portrait, so nothing is fetched from the network.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Sizes"
  description="size sets the box; the image and fallback fill it."
  source={avatarSizesRaw}
  component={AvatarSizes}
/>

<DemoShow
  title="Loading status"
  description="A source that fails keeps the fallback. Every part receives loadingStatus, so the fallback can say something different on error."
  source={avatarLoadingStatusRaw}
  component={AvatarLoadingStatusDemo}
/>

<DemoShow
  title="Fallback delay"
  description="delay waits before showing the fallback, so a fast image appears without initials flashing first."
  source={avatarFallbackDelayRaw}
  component={AvatarFallbackDelay}
/>

<DemoShow
  title="Interactive"
  description="The render snippet turns the root into a button. Its accessible name stays available while the image loads."
  source={avatarInteractiveRaw}
  component={AvatarInteractive}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="Avatar size" rows={sizeRows} />

<PropsTable caption="data-loading-status (every part)" rows={loadingStatusRows} />

`fractalstyler.css` tints the root with the theme colour when
`data-loading-status="error"`. To change it, add a
`[data-slot="avatar"][data-loading-status="error"]` rule in your CSS after the
Negentropy imports.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Avatar (root)" rows={rootRows} />

<PropsTable caption="AvatarImage" rows={imageRows} />

<PropsTable caption="AvatarFallback" rows={fallbackRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Give the image meaningful `alt` text. Include the person's name in the fallback too, with visually hidden text if you only show initials.
- When a visible name beside the avatar already identifies the person, use an empty `alt` and hide decorative fallback content with `aria-hidden="true"`.
- The fallback is not a live region: a screen reader reads the name in either state, because both the image and the fallback carry it.
- An interactive avatar renders a real `<button>` through `render`, with an `aria-label` that stays available while the image loads. It responds to **Enter** and **Space**.
- The root is a `span` by default and is not focusable; nothing traps focus or announces loading on its own.

</Section>
