<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import RadioBasic from "../../demos/radio/basic.svelte"
  import radioBasicRaw from "../../demos/radio/basic.svelte?raw"
  import RadioControlled from "../../demos/radio/controlled.svelte"
  import radioControlledRaw from "../../demos/radio/controlled.svelte?raw"
  import RadioSizes from "../../demos/radio/sizes.svelte"
  import radioSizesRaw from "../../demos/radio/sizes.svelte?raw"
  import RadioDisabled from "../../demos/radio/disabled.svelte"
  import radioDisabledRaw from "../../demos/radio/disabled.svelte?raw"
  import RadioCards from "../../demos/radio/cards.svelte"
  import radioCardsRaw from "../../demos/radio/cards.svelte?raw"
  import RadioReadonly from "../../demos/radio/readonly.svelte"
  import radioReadonlyRaw from "../../demos/radio/readonly.svelte?raw"
  import RadioForm from "../../demos/radio/form.svelte"
  import radioFormRaw from "../../demos/radio/form.svelte?raw"
  import { sizeRows, stateAttrRows, groupRows, negentropyRows, radioSdkRows, indicatorRows, stateRows } from "../data/radio"

  const installCode = `import { RadioGroup, Radio, RadioIndicator } from "@fractaldesign/negentropy-ui/radio"`

  const usageCode = `<script lang="ts">
  import { RadioGroup, Radio, RadioIndicator } from "@fractaldesign/negentropy-ui/radio"
<\/script>

<RadioGroup defaultValue="standard" aria-label="Shipping speed">
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Radio value="standard"><RadioIndicator /></Radio>
    Standard
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Radio value="express"><RadioIndicator /></Radio>
    Express
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Radio value="overnight"><RadioIndicator /></Radio>
    Overnight
  </label>
</RadioGroup>`
</script>

<DemoShow
  title="Basic"
  description="Click an option, or focus one and use the arrow keys to move the selection."
  source={radioBasicRaw}
  component={RadioBasic}
/>

<Section id="installation" title="Installation">

Radio is part of Negentropy UI and wraps `@ui-sdk/svelte/radio`. Install and import
the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The behavior comes from `@ui-sdk/core`, installed alongside `@ui-sdk/svelte`.
`createRadioGroupController` is re-exported for checking a radio from anywhere.

</Section>

<Section id="usage" title="Usage">

Give each radio a unique `value` and wrap it with its text in a `<label>`. The
group's value is the checked radio's value. Name the group with `aria-label` or
`aria-labelledby`. Without `defaultValue` nothing starts checked, and Tab enters on
the first enabled radio.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled"
  description="bind:value owns the selection, so a button elsewhere can change it."
  source={radioControlledRaw}
  component={RadioControlled}
/>

<DemoShow
  title="Sizes"
  description="size='sm' | 'md' | 'lg' scales the circle and its dot together."
  source={radioSizesRaw}
  component={RadioSizes}
/>

<DemoShow
  title="Disabled"
  description="Disable the whole group, or one radio. Arrow keys skip disabled radios."
  source={radioDisabledRaw}
  component={RadioDisabled}
/>

<DemoShow
  title="Choice cards"
  description="Wrap an option's content in its label to make the whole card clickable."
  source={radioCardsRaw}
  component={RadioCards}
/>

<DemoShow
  title="Read-only"
  description="readOnly keeps the value and the tab stop: arrow keys move focus but check nothing."
  source={radioReadonlyRaw}
  component={RadioReadonly}
/>

<DemoShow
  title="In a form"
  description="name submits the checked value; required blocks submission until there's a choice; Reset restores defaultValue."
  source={radioFormRaw}
  component={RadioForm}
/>

</Section>

<Section id="variants" title="Variants">

Radio has one visual axis, `size`, set on each Radio as `data-size`; the dot's
diameter follows it. The group stacks vertically by default (`box`) — pass
`class="row"` for a horizontal row.

<PropsTable caption="size" rows={sizeRows} />

<PropsTable caption="State attributes" rows={stateAttrRows} />

</Section>

<Section id="api" title="API reference">

Every part forwards native HTML attributes plus its `render` and `children`
snippets, which receive the part's state.

<PropsTable caption="RadioGroup (root)" rows={groupRows} />

<PropsTable caption="Radio — Negentropy props" rows={negentropyRows} />

<PropsTable caption="Radio — ui-sdk options" rows={radioSdkRows} />

<PropsTable caption="RadioIndicator" rows={indicatorRows} />

<PropsTable caption="State (snippets)" rows={stateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA radio group pattern: `role="radiogroup"` with `role="radio"` items and `aria-checked`, behaving like native radios that share a name.
- **Tab** enters the group once, onto the checked radio or the first enabled one, and leaves after one stop.
- **Arrow keys** move to the next or previous radio and check it, skipping disabled ones; they wrap at both ends unless `loop={false}`.
- **Space** checks the focused radio. **Enter** submits its form and never checks a radio.
- In right-to-left pages **ArrowLeft** moves to the next radio and **ArrowRight** to the previous; Up and Down keep their direction.
- Name the group with `aria-label` or `aria-labelledby`; each radio's label is its own accessible name.
- A read-only group moves focus with arrow keys but checks nothing. A disabled `<fieldset>` disables the group too.

</Section>
