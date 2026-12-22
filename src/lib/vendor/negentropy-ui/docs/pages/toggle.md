<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ToggleBasic from "../../demos/toggle/basic.svelte"
  import toggleBasicRaw from "../../demos/toggle/basic.svelte?raw"
  import ToggleLabel from "../../demos/toggle/label.svelte"
  import toggleLabelRaw from "../../demos/toggle/label.svelte?raw"
  import ToggleControlled from "../../demos/toggle/controlled.svelte"
  import toggleControlledRaw from "../../demos/toggle/controlled.svelte?raw"
  import ToggleGroupDemo from "../../demos/toggle/group.svelte"
  import toggleGroupRaw from "../../demos/toggle/group.svelte?raw"
  import ToggleSingle from "../../demos/toggle/single.svelte"
  import toggleSingleRaw from "../../demos/toggle/single.svelte?raw"
  import ToggleVariants from "../../demos/toggle/variants.svelte"
  import toggleVariantsRaw from "../../demos/toggle/variants.svelte?raw"
  import ToggleDisabled from "../../demos/toggle/disabled.svelte"
  import toggleDisabledRaw from "../../demos/toggle/disabled.svelte?raw"
  import ToggleVertical from "../../demos/toggle/vertical.svelte"
  import toggleVerticalRaw from "../../demos/toggle/vertical.svelte?raw"
  import ToggleRender from "../../demos/toggle/render.svelte"
  import toggleRenderRaw from "../../demos/toggle/render.svelte?raw"
  import { toneRows, sizeRows, groupVariantRows, stateAttrRows, toggleNegentropyRows, toggleSdkRows, iconRows, groupNegentropyRows, groupSdkRows, stateRows, controllerRows } from "../data/toggle"

  const installCode = `import { Toggle, ToggleIcon, ToggleGroup } from "@fractaldesign/negentropy-ui/toggle"`

  const usageCode = `<script lang="ts">
  import { Star } from "@lucide/svelte"
  import { Toggle, ToggleIcon } from "@fractaldesign/negentropy-ui/toggle"
<\/script>

<Toggle size="icon" aria-label="Star">
  <ToggleIcon><Star /></ToggleIcon>
</Toggle>`

  const groupUsageCode = `<script lang="ts">
  import { Bold, Italic, Underline } from "@lucide/svelte"
  import { Toggle, ToggleGroup, ToggleIcon } from "@fractaldesign/negentropy-ui/toggle"
<\/script>

<ToggleGroup multiple aria-label="Text formatting" defaultValue={["bold"]}>
  <Toggle value="bold" tone="ghost" size="icon" aria-label="Bold">
    <ToggleIcon><Bold /></ToggleIcon>
  </Toggle>
  <Toggle value="italic" tone="ghost" size="icon" aria-label="Italic">
    <ToggleIcon><Italic /></ToggleIcon>
  </Toggle>
  <Toggle value="underline" tone="ghost" size="icon" aria-label="Underline">
    <ToggleIcon><Underline /></ToggleIcon>
  </Toggle>
</ToggleGroup>`
</script>

<DemoShow
  title="Basic"
  description="Press the star, or focus it and press Enter or Space. It stays pressed until you press it again."
  source={toggleBasicRaw}
  component={ToggleBasic}
/>

<Section id="installation" title="Installation">

Toggle is part of Negentropy UI and wraps `@ui-sdk/svelte/toggle`. Install and import
the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The behavior comes from `@ui-sdk/core`, installed alongside `@ui-sdk/svelte`.
`createToggleController` and `createToggleGroupController` are re-exported for
pressing toggles from anywhere, such as a keyboard shortcut.

</Section>

<Section id="usage" title="Usage">

A toggle is a button that stays on until you press it again. Keep its label the same
in both states — screen readers announce whether it's pressed — and give an icon-only
toggle an `aria-label`. `ToggleIcon` is optional: it holds an icon and hides it from
screen readers. Set `defaultPressed` to start pressed.

<CodeBlock code={usageCode} />

Put several toggles in a `ToggleGroup` to share one value and arrow-key navigation.
Give the group an accessible name and each toggle a `value`; the group's value is
always an array of the pressed values, in document order. Inside a group the group
owns the state, so a toggle's own `pressed` and `defaultPressed` don't apply.

<CodeBlock code={groupUsageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Icon and label"
  description="The icon is hidden from screen readers, so the text alone names the button."
  source={toggleLabelRaw}
  component={ToggleLabel}
/>

<DemoShow
  title="Controlled"
  description="bind:pressed owns the state, and a controller presses the toggle from a button elsewhere."
  source={toggleControlledRaw}
  component={ToggleControlled}
/>

<DemoShow
  title="Group, several pressed"
  description="multiple keeps every pressed toggle in the value. Arrow keys move focus without pressing anything."
  source={toggleGroupRaw}
  component={ToggleGroupDemo}
/>

<DemoShow
  title="Single selection"
  description="Without multiple, pressing one toggle unpresses the others. deselectable={false} keeps one pressed; mirror flips the directional icons in RTL."
  source={toggleSingleRaw}
  component={ToggleSingle}
/>

<DemoShow
  title="Tones and sizes"
  description="tone sets the pressed treatment; size sets height, padding and icon size. size='icon' is square, for icon-only toggles."
  source={toggleVariantsRaw}
  component={ToggleVariants}
/>

<DemoShow
  title="Disabled"
  description="A disabled group keeps its tab stop and reports aria-disabled. focusableWhenDisabled keeps a lone toggle focusable so its hint can be read."
  source={toggleDisabledRaw}
  component={ToggleDisabled}
/>

<DemoShow
  title="Vertical"
  description="orientation='vertical' stacks the group and moves focus with Up and Down instead of Left and Right."
  source={toggleVerticalRaw}
  component={ToggleVertical}
/>

<DemoShow
  title="Custom rendering"
  description="The render snippet receives the props to spread and the state, so the icon can fill from pressed."
  source={toggleRenderRaw}
  component={ToggleRender}
/>

</Section>

<Section id="variants" title="Variants">

Combine `tone` and `size` on a toggle. A group takes `variant`: `pills` wraps it in a
tinted tray, `plain` leaves it bare. Ghost toggles inside a pills tray read as a
toolbar.

<PropsTable caption="tone" rows={toneRows} />

<PropsTable caption="size" rows={sizeRows} />

<PropsTable caption="ToggleGroup variant" rows={groupVariantRows} />

<PropsTable caption="State attributes" rows={stateAttrRows} />

</Section>

<Section id="api" title="API reference">

Every part forwards native HTML attributes plus its `render` and `children` snippets,
which receive the part's state. A toggle always renders `type="button"`, so pressing
it never submits a form, and toggles submit no value — use Checkbox or Radio for form
choices.

<PropsTable caption="Toggle — Negentropy props" rows={toggleNegentropyRows} />

<PropsTable caption="Toggle — ui-sdk options" rows={toggleSdkRows} />

<PropsTable caption="ToggleIcon" rows={iconRows} />

<PropsTable caption="ToggleGroup — Negentropy props" rows={groupNegentropyRows} />

<PropsTable caption="ToggleGroup — ui-sdk options" rows={groupSdkRows} />

<PropsTable caption="State (snippets)" rows={stateRows} />

<PropsTable caption="Controllers" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the toggle button in the WAI-ARIA button pattern: a native button with `aria-pressed`. Its accessible name stays the same in both states.
- A group follows the keyboard of the WAI-ARIA toolbar pattern but carries `role="group"` — not `toolbar`, so it can sit inside a Toolbar, and not `radiogroup`, since its toggles are buttons.
- **Enter** and **Space** press or unpress the focused toggle.
- A group is one tab stop. **Tab** first enters on its first enabled pressed toggle, or its first enabled one, and later returns to the last focused toggle. The group itself is never a tab stop.
- **Left** and **Right** move focus in a horizontal group, swapped in right-to-left pages; **Up** and **Down** move focus in a vertical one. Moving focus never presses anything.
- **Home** and **End** move focus to the first or last toggle. Focus wraps at both ends unless `loop={false}`.
- Name the group with `aria-label` or `aria-labelledby`, and give every icon-only toggle an `aria-label`. `ToggleIcon` is hidden from screen readers.
- A disabled toggle on its own leaves the tab order unless `focusableWhenDisabled` is set; in a group, disabled toggles stay reachable with arrow keys and report `aria-disabled`. Explain why with `aria-describedby`.
- Use Radio instead when arrow keys should select an option as they move: a toggle group moves focus first and waits for a press.

</Section>
