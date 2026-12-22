<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import MenuBasic from "../../demos/menu/basic.svelte"
  import menuBasicRaw from "../../demos/menu/basic.svelte?raw"
  import MenuIconsAndShortcuts from "../../demos/menu/icons-and-shortcuts.svelte"
  import menuIconsAndShortcutsRaw from "../../demos/menu/icons-and-shortcuts.svelte?raw"
  import MenuCheckboxesAndRadioItems from "../../demos/menu/checkboxes-and-radio-items.svelte"
  import menuCheckboxesAndRadioItemsRaw from "../../demos/menu/checkboxes-and-radio-items.svelte?raw"
  import MenuSubmenus from "../../demos/menu/submenus.svelte"
  import menuSubmenusRaw from "../../demos/menu/submenus.svelte?raw"
  import MenuContextMenu from "../../demos/menu/context-menu.svelte"
  import menuContextMenuRaw from "../../demos/menu/context-menu.svelte?raw"
  import MenuControlled from "../../demos/menu/controlled.svelte"
  import menuControlledRaw from "../../demos/menu/controlled.svelte?raw"
  import {
    triggerToneRows,
    triggerSizeRows,
    placementRows,
    rootRows,
    triggerRows,
    contextTriggerRows,
    contentRows,
    itemRows,
    checkboxItemRows,
    radioRows,
    indicatorIconRows,
    subRows,
    groupRows,
    keyboardRows,
  } from "../data/menu"

  const installCode = `import {
  Menu, MenuTrigger, MenuContent, MenuItem, MenuSeparator,
  MenuCheckboxItem, MenuRadioGroup, MenuRadioItem, MenuItemIndicator,
  MenuGroup, MenuGroupLabel, MenuItemIcon, MenuSub, MenuSubTrigger, MenuSubContent,
} from "@fractaldesign/negentropy-ui/menu"`

  const usageCode = `<script lang="ts">
  import { Menu, MenuTrigger, MenuContent, MenuItem, MenuSeparator } from "@fractaldesign/negentropy-ui/menu"
  let action = $state("none")
<\/script>

<Menu onAction={(value) => (action = value)}>
  <MenuTrigger>Actions</MenuTrigger>
  <MenuContent>
    <MenuItem value="rename">Rename</MenuItem>
    <MenuItem value="duplicate">Duplicate</MenuItem>
    <MenuSeparator />
    <MenuItem value="delete" destructive>Delete</MenuItem>
  </MenuContent>
</Menu>
<p class="text-sm text-muted">Last action: {action}</p>`
</script>

<DemoShow
  title="Basic"
  description="Open it and choose an item with the pointer, or the arrow keys and Enter. Delete is destructive."
  source={menuBasicRaw}
  component={MenuBasic}
/>

<Section id="installation" title="Installation">

Menu is part of Negentropy UI and wraps `@ui-sdk/svelte/menu`. Install and
import its parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Put the trigger and the content inside the root. Give each item a `value` and
handle `onAction` on the menu to run the chosen command. A separator divides
items without becoming a focus stop.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Icons and shortcuts"
  description="Icons live in MenuItemIcon so screen readers and typeahead skip them. shortcut shows a platform hint and sets aria-keyshortcuts."
  source={menuIconsAndShortcutsRaw}
  component={MenuIconsAndShortcuts}
/>

<DemoShow
  title="Checkboxes and radio items"
  description="Checkbox and radio items keep the menu open so several settings can change in one visit. Both bind two-way."
  source={menuCheckboxesAndRadioItemsRaw}
  component={MenuCheckboxesAndRadioItems}
/>

<DemoShow
  title="Submenus"
  description="Hover or press the arrow toward a submenu to open it. Escape closes only that level and returns focus to its trigger."
  source={menuSubmenusRaw}
  component={MenuSubmenus}
/>

<DemoShow
  title="Context menu"
  description="MenuContextTrigger opens at the pointer on a right-click or long press, and on Shift+F10 when focused."
  source={menuContextMenuRaw}
  component={MenuContextMenu}
/>

<DemoShow
  title="Controlled"
  description="bind:open lets a parent open and close the menu. onOpenChange carries a reason and can cancel the change."
  source={menuControlledRaw}
  component={MenuControlled}
/>

</Section>

<Section id="variants" title="Variants">

Style the trigger with `tone` and `size`; place the popup with the MenuContent
options below.

<PropsTable caption="MenuTrigger tone" rows={triggerToneRows} />

<PropsTable caption="MenuTrigger size" rows={triggerSizeRows} />

<PropsTable caption="MenuContent placement" rows={placementRows} />

State attributes: `data-open`, `data-closed`, `data-highlighted`,
`data-checked`, `data-unchecked`, `data-disabled`, `data-destructive`,
`data-pending`, `data-side`, `data-align`, `data-presentation`. CSS variables:
`--anchor-width`, `--available-height`, `--transform-origin`.

</Section>

<Section id="api" title="API reference">

Every part forwards its native attributes plus the props below.

<PropsTable caption="Menu (root)" rows={rootRows} />

<PropsTable caption="MenuTrigger" rows={triggerRows} />

<PropsTable caption="MenuContextTrigger" rows={contextTriggerRows} />

<PropsTable caption="MenuContent / MenuSubContent" rows={contentRows} />

<PropsTable caption="MenuItem" rows={itemRows} />

<PropsTable caption="MenuCheckboxItem" rows={checkboxItemRows} />

<PropsTable caption="MenuRadioGroup / MenuRadioItem" rows={radioRows} />

<PropsTable caption="MenuItemIndicator / MenuItemIcon" rows={indicatorIconRows} />

<PropsTable caption="MenuSub / MenuSubTrigger" rows={subRows} />

<PropsTable caption="MenuGroup / MenuGroupLabel / MenuSeparator / MenuShortcut / MenuItems" rows={groupRows} />

</Section>

<Section id="accessibility" title="Accessibility">

Follows the WAI-ARIA menu button pattern. The trigger advertises its menu with
`aria-haspopup` and `aria-expanded`; the content is a `menu` of `menuitem`,
`menuitemcheckbox` and `menuitemradio` elements.

<PropsTable caption="Keyboard" rows={keyboardRows} />

- Disabled items stay focusable so people can discover them, but cannot run or open a submenu. A disabled trigger is a native disabled button unless `focusableWhenDisabled` is set.
- Checkbox and radio items keep the menu open by default; `closeOnSelect` changes either default.
- Put decorative icons in `MenuItemIcon` so they stay out of the accessible name and out of typeahead. An icon-only item still needs an `aria-label`.
- When an item's content isn't plain text, set `label` for typeahead and `aria-label` for the accessible name — they are different things.
- A pending item gets `aria-busy` and `aria-disabled`, and after a second screen readers hear `pendingAnnouncement`.
- Give a context area a tab stop so Shift+F10 and the context-menu key open it from the keyboard.

</Section>
