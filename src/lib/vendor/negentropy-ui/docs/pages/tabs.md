<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import TabsBasic from "../../demos/tabs/basic.svelte"
  import tabsBasicRaw from "../../demos/tabs/basic.svelte?raw"
  import TabsPills from "../../demos/tabs/pills.svelte"
  import tabsPillsRaw from "../../demos/tabs/pills.svelte?raw"
  import TabsVertical from "../../demos/tabs/vertical.svelte"
  import tabsVerticalRaw from "../../demos/tabs/vertical.svelte?raw"
  import TabsControlled from "../../demos/tabs/controlled.svelte"
  import tabsControlledRaw from "../../demos/tabs/controlled.svelte?raw"
  import TabsWithIcons from "../../demos/tabs/with-icons.svelte"
  import tabsWithIconsRaw from "../../demos/tabs/with-icons.svelte?raw"
  import { variantRows, orientationRows, rootRows, listRows, tabRows, panelRows } from "../data/tabs"

  const installCode = `import { Tabs, TabsList, TabsTab, TabsPanel } from "@fractaldesign/negentropy-ui/tabs"`

  const usageCode = `<script lang="ts">
  import { Tabs, TabsList, TabsTab, TabsPanel } from "@fractaldesign/negentropy-ui/tabs"
<\/script>

<Tabs defaultValue="account">
  <TabsList aria-label="Settings">
    <TabsTab value="account">Account</TabsTab>
    <TabsTab value="password">Password</TabsTab>
  </TabsList>
  <TabsPanel value="account">Manage your profile.</TabsPanel>
  <TabsPanel value="password">Choose a new password.</TabsPanel>
</Tabs>`
</script>

<DemoShow
  title="Basic"
  description="Choose a tab, or focus one and use the Left and Right arrow keys."
  source={tabsBasicRaw}
  component={TabsBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/tabs`.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Give each tab and its panel the same unique `value`, and give the list an
accessible name. `defaultValue` chooses the initial tab; otherwise the first
enabled tab is selected.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Pills"
  description="variant='pills' gives a segmented look."
  source={tabsPillsRaw}
  component={TabsPills}
/>

<DemoShow
  title="Vertical"
  description="orientation='vertical' uses Up and Down arrow keys."
  source={tabsVerticalRaw}
  component={TabsVertical}
/>

<DemoShow
  title="Controlled"
  description="bind:value controls the selection from outside."
  source={tabsControlledRaw}
  component={TabsControlled}
/>

<DemoShow
  title="With icons"
  description="Tabs accept icons alongside their label."
  source={tabsWithIconsRaw}
  component={TabsWithIcons}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="TabsList variant" rows={variantRows} />

<PropsTable caption="Tabs orientation" rows={orientationRows} />

State attributes for styling: `data-selected`, `data-disabled`,
`data-orientation`.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Tabs (root)" rows={rootRows} />

<PropsTable caption="TabsList" rows={listRows} />

<PropsTable caption="TabsTab" rows={tabRows} />

<PropsTable caption="TabsPanel" rows={panelRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Uses the WAI-ARIA tabs pattern: `role="tablist"`, `role="tab"` with `aria-selected`, and `role="tabpanel"` linked by `aria-labelledby`.
- **Left/Right** (horizontal) or **Up/Down** (vertical) move focus between tabs; **Home/End** jump to the first/last.
- With `activation="automatic"` the focused tab is selected immediately; with `"manual"`, **Enter/Space** selects.
- Disabled tabs stay focusable so they can be discovered, but cannot be selected.
- Give the list an `aria-label`; each tab's text is its accessible name.

</Section>
