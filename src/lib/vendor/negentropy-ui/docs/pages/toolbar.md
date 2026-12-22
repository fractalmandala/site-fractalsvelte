<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ToolbarBasic from "../../demos/toolbar/basic.svelte"
  import toolbarBasicRaw from "../../demos/toolbar/basic.svelte?raw"
  import ToolbarGroups from "../../demos/toolbar/groups.svelte"
  import toolbarGroupsRaw from "../../demos/toolbar/groups.svelte?raw"
  import ToolbarField from "../../demos/toolbar/field.svelte"
  import toolbarFieldRaw from "../../demos/toolbar/field.svelte?raw"
  import ToolbarLinks from "../../demos/toolbar/links.svelte"
  import toolbarLinksRaw from "../../demos/toolbar/links.svelte?raw"
  import ToolbarVertical from "../../demos/toolbar/vertical.svelte"
  import toolbarVerticalRaw from "../../demos/toolbar/vertical.svelte?raw"
  import ToolbarDisabled from "../../demos/toolbar/disabled.svelte"
  import toolbarDisabledRaw from "../../demos/toolbar/disabled.svelte?raw"
  import ToolbarController from "../../demos/toolbar/controller.svelte"
  import toolbarControllerRaw from "../../demos/toolbar/controller.svelte?raw"
  import {
    orientationRows,
    buttonAppearanceRows,
    composingRows,
    rootRows,
    buttonRows,
    inputRows,
    groupRows,
    linkRows,
    separatorRows,
    controllerRows,
  } from "../data/toolbar"

  const installCode = `import {
  Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator,
} from "@fractaldesign/negentropy-ui/toolbar"`

  const usageCode = `<script lang="ts">
  import { Bold, Italic, Underline, Link } from "@lucide/svelte"
  import {
    Toolbar, ToolbarButton, ToolbarSeparator,
  } from "@fractaldesign/negentropy-ui/toolbar"

  const formats = [
    { label: "Bold", icon: Bold },
    { label: "Italic", icon: Italic },
    { label: "Underline", icon: Underline },
  ]

  let pressed = $state<Record<string, boolean>>({})
  let log = $state("Nothing pressed yet")

  function toggleFormat(label: string) {
    pressed[label] = !pressed[label]
    log = label + (pressed[label] ? " on" : " off")
  }
<\/script>

<Toolbar aria-label="Formatting">
  {#each formats as { label, icon: Icon } (label)}
    <ToolbarButton
      aria-label={label}
      aria-pressed={!!pressed[label]}
      data-pressed={pressed[label] ? "" : undefined}
      onclick={() => toggleFormat(label)}
    >
      <Icon aria-hidden="true" />
    </ToolbarButton>
  {/each}
  <ToolbarSeparator />
  <ToolbarButton aria-label="Insert link" onclick={() => (log = "Insert link")}>
    <Link aria-hidden="true" />
  </ToolbarButton>
</Toolbar>
<p>{log}</p>`
</script>

<DemoShow
  title="Basic"
  description="Tab into the toolbar, then use Left and Right. Space presses the focused style; moving focus never presses anything."
  source={toolbarBasicRaw}
  component={ToolbarBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap `@ui-sdk/svelte/toolbar`.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Put buttons, links and fields straight inside `Toolbar`. Name the toolbar with
`aria-label`, and give every icon-only control its own. `ToolbarGroup` names a
set of related items and `ToolbarSeparator` draws a line between sets. Toggles
and toggle groups join the navigation on their own; menu and select triggers
join through `ToolbarButton`, and other fields through `ToolbarInput`, using a
`render` snippet that spreads its `props` onto the inner component.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Groups"
  description="A group names a set of items. A disabled group disables everything in it, but the items stay reachable so a tooltip can say why."
  source={toolbarGroupsRaw}
  component={ToolbarGroups}
/>

<DemoShow
  title="Field"
  description="A field keeps Home, End and the arrows for its caret. An arrow leaves it only from the end it points at, with nothing selected."
  source={toolbarFieldRaw}
  component={ToolbarField}
/>

<DemoShow
  title="Links"
  description="A link joins the same focus order and keeps its link behavior: Enter follows the href, and a modified click is left to the browser."
  source={toolbarLinksRaw}
  component={ToolbarLinks}
/>

<DemoShow
  title="Vertical"
  description="orientation='vertical' moves with Up and Down, like a canvas palette. Separators turn to run across the toolbar."
  source={toolbarVerticalRaw}
  component={ToolbarVertical}
/>

<DemoShow
  title="Disabled"
  description="A disabled item stays focusable with aria-disabled by default. focusableWhenDisabled={false} makes it natively disabled and skips it. A disabled toolbar keeps its one tab stop."
  source={toolbarDisabledRaw}
  component={ToolbarDisabled}
/>

<DemoShow
  title="Controller"
  description="A controller focuses the toolbar from anywhere — the item focused last, or the first. Editors bind it to Alt+F10."
  source={toolbarControllerRaw}
  component={ToolbarController}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="Toolbar orientation" rows={orientationRows} />

<PropsTable caption="ToolbarButton appearance" rows={buttonAppearanceRows} />

State attributes for styling: `data-orientation` and `data-disabled` on the
root, groups, buttons, links and fields. On a separator `data-orientation` is
the way the line runs — across the toolbar, so `vertical` in a horizontal
toolbar. Each part also carries a `data-slot`, such as `toolbar-button`. Toggles
inside keep their own `data-pressed`.

<PropsTable caption="Composing other controls" rows={composingRows} />

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Toolbar (root)" rows={rootRows} />

<PropsTable caption="ToolbarButton" rows={buttonRows} />

<PropsTable caption="ToolbarInput" rows={inputRows} />

<PropsTable caption="ToolbarGroup" rows={groupRows} />

<PropsTable caption="ToolbarLink" rows={linkRows} />

<PropsTable caption="ToolbarSeparator" rows={separatorRows} />

<PropsTable caption="ToolbarController" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA toolbar pattern: the root has `role="toolbar"` and `aria-orientation`, groups have `role="group"`, and separators have `role="separator"` running across the toolbar.
- **One tab stop, a roving focus.** Tab enters on the first enabled item, then returns to the item focused last. The next Tab leaves the toolbar, and Shift+Tab from after it lands back on that tab stop.
- **ArrowRight / ArrowLeft** move focus in a horizontal toolbar; **ArrowDown / ArrowUp** in a vertical one. They wrap unless `loop={false}`, and in right-to-left text Left and Right swap.
- **Home / End** focus the first or last item, except inside a field, where they move the caret.
- **Enter / Space** activate a button or toggle, or open its popup. Moving focus never presses a toggle.
- Controls keep the keys they use: Down opens a menu, and Up and Down step a number field. Entering a field with an arrow puts the caret at the far end in that direction — press the same arrow again to leave, or the other arrow to edit.
- A disabled item stays reachable and says it's disabled, so a tooltip can explain why; `focusableWhenDisabled={false}` makes it natively disabled and skipped instead. A disabled toolbar keeps one tab stop and every item reports disabled.
- Name the toolbar with `aria-label`, name each group the same way, and give every icon-only control its own label — the icon itself is `aria-hidden`.

</Section>
