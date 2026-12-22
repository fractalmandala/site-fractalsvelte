<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import SwitchBasic from "../../demos/switch/basic.svelte"
  import switchBasicRaw from "../../demos/switch/basic.svelte?raw"
  import SwitchControlled from "../../demos/switch/controlled.svelte"
  import switchControlledRaw from "../../demos/switch/controlled.svelte?raw"
  import SwitchSizes from "../../demos/switch/sizes.svelte"
  import switchSizesRaw from "../../demos/switch/sizes.svelte?raw"
  import SwitchStates from "../../demos/switch/states.svelte"
  import switchStatesRaw from "../../demos/switch/states.svelte?raw"
  import SwitchIcons from "../../demos/switch/icons.svelte"
  import switchIconsRaw from "../../demos/switch/icons.svelte?raw"
  import SwitchCards from "../../demos/switch/cards.svelte"
  import switchCardsRaw from "../../demos/switch/cards.svelte?raw"
  import SwitchForm from "../../demos/switch/form.svelte"
  import switchFormRaw from "../../demos/switch/form.svelte?raw"
  import SwitchAsync from "../../demos/switch/async.svelte"
  import switchAsyncRaw from "../../demos/switch/async.svelte?raw"
  import { sizeRows, stateAttrRows, negentropyRows, sdkRows, thumbRows, stateRows } from "../data/switch"

  const installCode = `import { Switch, SwitchThumb } from "@fractaldesign/negentropy-ui/switch"`

  const usageCode = `<script lang="ts">
  import { Switch, SwitchThumb } from "@fractaldesign/negentropy-ui/switch"
<\/script>

<label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
  Airplane mode
  <Switch>
    <SwitchThumb />
  </Switch>
</label>`
</script>

<DemoShow
  title="Basic"
  description="Click the switch or its label, or focus it and press Space."
  source={switchBasicRaw}
  component={SwitchBasic}
/>

<Section id="installation" title="Installation">

Switch is part of Negentropy UI and wraps `@ui-sdk/svelte/switch`. Install and import
the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The behavior comes from `@ui-sdk/core`, installed alongside `@ui-sdk/svelte`.
`createSwitchController` is re-exported for driving a switch from anywhere.

</Section>

<Section id="usage" title="Usage">

A switch is for a setting that takes effect as soon as it changes. Keep its label the
same in both states: the label says what the setting is, and the switch shows whether
it's on. `SwitchThumb` stays mounted and slides with the state.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled"
  description="bind:checked owns the value, so a button elsewhere can change it."
  source={switchControlledRaw}
  component={SwitchControlled}
/>

<DemoShow
  title="Sizes"
  description="size='sm' | 'md' | 'lg' scales the track, and the thumb follows it."
  source={switchSizesRaw}
  component={SwitchSizes}
/>

<DemoShow
  title="Disabled and read-only"
  description="Disabled leaves the tab order and submits nothing; read-only stays focusable and still submits."
  source={switchStatesRaw}
  component={SwitchStates}
/>

<DemoShow
  title="Icon in the thumb"
  description="The thumb's children snippet receives its state, so it can show a sun or a moon."
  source={switchIconsRaw}
  component={SwitchIcons}
/>

<DemoShow
  title="Choice cards"
  description="A whole card can be the label, so a click anywhere on it toggles the setting."
  source={switchCardsRaw}
  component={SwitchCards}
/>

<DemoShow
  title="In a form"
  description="A switch that's on submits its value; one that's off submits nothing. Reset restores defaultChecked."
  source={switchFormRaw}
  component={SwitchForm}
/>

<DemoShow
  title="Saving asynchronously"
  description="Cancel the change in onCheckedChange while a save is running, so the value only commits once it's saved. aria-busy and a spinner in the thumb report the wait."
  source={switchAsyncRaw}
  component={SwitchAsync}
/>

</Section>

<Section id="variants" title="Variants">

Switch has one visual axis, `size`. The track sets it as `data-size`, and the
thumb's size and travel follow it, so it always fits and travels the right
distance — and it reverses under `dir="rtl"`.

<PropsTable caption="size" rows={sizeRows} />

<PropsTable caption="State attributes (Switch and SwitchThumb)" rows={stateAttrRows} />

</Section>

<Section id="api" title="API reference">

Both parts forward native HTML attributes plus their `render` and `children` snippets,
which receive the part's state.

<PropsTable caption="Switch — Negentropy props" rows={negentropyRows} />

<PropsTable caption="Switch — ui-sdk options" rows={sdkRows} />

<PropsTable caption="SwitchThumb" rows={thumbRows} />

<PropsTable caption="State (snippets)" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA switch pattern: a button with `role="switch"` and `aria-checked`, plus a hidden native checkbox that takes part in forms.
- **Tab** moves to the next switch; **Space** turns it on or off; **Enter** submits its form and never toggles it.
- Keep the label the same in both states. The label names the setting; `aria-checked` says whether it's on, so renaming it would hide the change from screen readers.
- Clicking the label toggles the switch. Wrap both in a `<label>`, or give the switch an `aria-label`.
- A disabled `<fieldset>` disables the switches inside it. Read-only switches stay focusable and still submit.
- While a save is running, set `aria-busy` and cancel the change in `onCheckedChange` so the value only commits once it's saved.

</Section>
