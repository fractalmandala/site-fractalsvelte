<script lang="ts">
  import { Section, CodeBlock } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import PatternTabs from "../../demos/patterns/tabs.svelte"
  import patternTabsRaw from "../../demos/patterns/tabs.svelte?raw"
  import PatternOverridePreset from "../../demos/patterns/override-preset.svelte"
  import patternOverridePresetRaw from "../../demos/patterns/override-preset.svelte?raw"
  import PatternRenderLink from "../../demos/patterns/render-link.svelte"
  import patternRenderLinkRaw from "../../demos/patterns/render-link.svelte?raw"
  import PatternChildrenState from "../../demos/patterns/children-state.svelte"
  import patternChildrenStateRaw from "../../demos/patterns/children-state.svelte?raw"
  import PatternControlledTabs from "../../demos/patterns/controlled-tabs.svelte"
  import patternControlledTabsRaw from "../../demos/patterns/controlled-tabs.svelte?raw"
  import PatternControlledDialog from "../../demos/patterns/controlled-dialog.svelte"
  import patternControlledDialogRaw from "../../demos/patterns/controlled-dialog.svelte?raw"

  const stateCode = `<!-- ui-sdk exposes state as data attributes; style them in class. -->
<Switch class="data-[checked]:bg-accent data-[disabled]:opacity-50" />
<Button class="data-[pending]:cursor-wait">Save</Button>
<TabsTab class="data-[selected]:text-accent">Account</TabsTab>`
</script>

<Section id="overview" title="The shape">

A component is a **Root** plus its **Parts**, imported together from
`#lib/components/<name>`. The wrapper forwards every prop to the ui-sdk part
and adds classes and variant props — it never reimplements behavior. Anything
the ui-sdk part accepts (HTML attributes, callbacks, snippets) passes straight
through.

</Section>

<Section id="parts" title="Root and parts">

Compose the parts inside the root. Tabs is a typical multi-part component: a
list of tabs and a panel per tab, matched by `value`.

<DemoShow
  title="Tabs"
  description="Root + TabsList + TabsTab + TabsPanel. Arrow keys move between tabs; the panel follows."
  source={patternTabsRaw}
  component={PatternTabs}
/>

</Section>

<Section id="styling" title="Class merging and variants">

Variant props like `tone` and `size` pick a preset. Your `class` is merged
with `cn()` (clsx + tailwind-merge), and on a conflict your class wins — so
you can override any preset without forking the component.

<DemoShow
  title="Override a preset"
  description="tone=outline gives the border; class rounds it fully and widens the padding."
  source={patternOverridePresetRaw}
  component={PatternOverridePreset}
/>

</Section>

<Section id="snippets" title="render and children snippets">

Two snippets give you full control. `render` swaps the element a part renders
— spread the provided `props` onto your own element to keep the behavior.
`children` receives the part's `state` so you can render from it.

<DemoShow
  title="render: become a link"
  description="The render snippet swaps in an anchor and keeps link semantics — no as prop."
  source={patternRenderLinkRaw}
  component={PatternRenderLink}
/>

<DemoShow
  title="children: read state"
  description="The thumb's children snippet receives state, so it shows a sun or a moon as it toggles."
  source={patternChildrenStateRaw}
  component={PatternChildrenState}
/>

</Section>

<Section id="controlled" title="Controlled state">

Start uncontrolled with `defaultValue` / `defaultOpen`, or take control with
`bind:value`, `bind:open` or `bind:checked`. The binding chains through the
wrapper to the ui-sdk part. Change callbacks like
`onValueChange(value, details)` tell you why a change happened, and
`details.cancel()` can stop it.

<DemoShow
  title="Controlled Tabs"
  description="bind:value keeps the selected tab in the parent; the readout stays in sync."
  source={patternControlledTabsRaw}
  component={PatternControlledTabs}
/>

<DemoShow
  title="Controlled Dialog"
  description="bind:open lets an external button open the dialog; Cancel and Done both close it."
  source={patternControlledDialogRaw}
  component={PatternControlledDialog}
/>

</Section>

<Section id="state" title="Styling from data attributes">

ui-sdk exposes state as data attributes, not JavaScript. Style them with
attribute selectors in `class`. There is no `data-state` — the attributes are
specific, like `data-open` and `data-checked`.

<CodeBlock code={stateCode} lang="svelte" />

| Attribute                | Meaning                                                        |
| ------------------------ | -------------------------------------------------------------- |
| `data-slot`              | Which part this element is (e.g. root, trigger, content).        |
| `data-open` / `data-closed` | Popup or disclosure open state.                              |
| `data-checked`           | Switch / checkbox / radio on state.                              |
| `data-selected`          | The chosen tab, option or item.                                  |
| `data-highlighted`       | The item under keyboard / pointer focus in a list.               |
| `data-disabled`          | The part is disabled.                                            |
| `data-orientation`       | `horizontal` or `vertical` (tabs, slider, separator).            |
| `data-side` / `data-align` | Where an anchored popup landed relative to its trigger.        |

</Section>
