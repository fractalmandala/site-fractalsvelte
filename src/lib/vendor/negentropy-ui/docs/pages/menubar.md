<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import MenubarApplicationBar from "../../demos/menubar/application-bar.svelte"
  import menubarApplicationBarRaw from "../../demos/menubar/application-bar.svelte?raw"
  import MenubarVertical from "../../demos/menubar/vertical.svelte"
  import menubarVerticalRaw from "../../demos/menubar/vertical.svelte?raw"
  import MenubarControllerAndDisabled from "../../demos/menubar/controller-and-disabled.svelte"
  import menubarControllerAndDisabledRaw from "../../demos/menubar/controller-and-disabled.svelte?raw"
  import MenubarNoWrapping from "../../demos/menubar/no-wrapping.svelte"
  import menubarNoWrappingRaw from "../../demos/menubar/no-wrapping.svelte?raw"
  import {
    orientationRows,
    modalRows,
    menubarRows,
    controllerRows,
    stateRows,
    triggerKeyboardRows,
    menuKeyboardRows,
  } from "../data/menubar"

  const installCode = `import { Menubar } from "@fractaldesign/negentropy-ui/menubar"
import { Menu, MenuTrigger, MenuContent, MenuItem } from "@fractaldesign/negentropy-ui/menu"`

  const usageCode = `<script lang="ts">
  import { Check, ChevronRight } from "@lucide/svelte"
  import { Menubar } from "@fractaldesign/negentropy-ui/menubar"
  import {
    Menu, MenuTrigger, MenuContent, MenuItem, MenuSeparator,
    MenuSub, MenuSubTrigger, MenuSubContent, MenuCheckboxItem,
    MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuGroupLabel,
  } from "@fractaldesign/negentropy-ui/menu"
  let chosen = $state("none")
  let ruler = $state(false)
  let appearance = $state<string | null>("System")
<\/script>

<Menubar aria-label="Application">
  <Menu onAction={(value) => (chosen = value)}>
    <MenuTrigger>File</MenuTrigger>
    <MenuContent>
      <MenuItem value="new" shortcut="mod+n">New document</MenuItem>
      <MenuItem value="open" shortcut="mod+o">Open…</MenuItem>
      <MenuSub>
        <MenuSubTrigger>Open recent <ChevronRight aria-hidden="true" /></MenuSubTrigger>
        <MenuSubContent>
          <MenuItem value="roadmap">Q3 roadmap</MenuItem>
          <MenuItem value="checklist">Launch checklist</MenuItem>
        </MenuSubContent>
      </MenuSub>
      <MenuSeparator />
      <MenuItem value="print" shortcut="mod+p">Print…</MenuItem>
    </MenuContent>
  </Menu>

  <Menu onAction={(value) => (chosen = value)}>
    <MenuTrigger>Edit</MenuTrigger>
    <MenuContent>
      <MenuItem value="undo" shortcut="mod+z" disabled>Undo</MenuItem>
      <MenuItem value="redo" shortcut="mod+shift+z">Redo</MenuItem>
      <MenuSeparator />
      <MenuItem value="cut" shortcut="mod+x">Cut</MenuItem>
      <MenuItem value="copy" shortcut="mod+c">Copy</MenuItem>
      <MenuItem value="paste" shortcut="mod+v">Paste</MenuItem>
    </MenuContent>
  </Menu>

  <Menu>
    <MenuTrigger>View</MenuTrigger>
    <MenuContent>
      <MenuCheckboxItem value="ruler" bind:checked={ruler}>
        <MenuItemIndicator keepMounted><Check aria-hidden="true" /></MenuItemIndicator>
        Show ruler
      </MenuCheckboxItem>
      <MenuCheckboxItem value="word-count" defaultChecked>
        <MenuItemIndicator keepMounted><Check aria-hidden="true" /></MenuItemIndicator>
        Show word count
      </MenuCheckboxItem>
      <MenuSeparator />
      <MenuRadioGroup name="appearance" bind:value={appearance}>
        <MenuGroupLabel>Appearance</MenuGroupLabel>
        {#each ["Light", "Dark", "System"] as option (option)}
          <MenuRadioItem value={option}>
            <MenuItemIndicator />
            {option}
          </MenuRadioItem>
        {/each}
      </MenuRadioGroup>
    </MenuContent>
  </Menu>
</Menubar>
<p class="text-sm text-muted">
  Chose {chosen} · ruler {ruler ? "on" : "off"} · {appearance}
</p>`
</script>

<DemoShow
  title="Application bar"
  description="File has submenus, Edit has shortcuts and a disabled item, View has checkboxes and an appearance choice. Once one menu is open, pointing at another trigger switches to it."
  source={menubarApplicationBarRaw}
  component={MenubarApplicationBar}
/>

<Section id="installation" title="Installation">

Menubar is part of Negentropy UI and wraps `@ui-sdk/svelte/menubar`. The bar is
one part; its menus come from the Menu component, which wraps
`@ui-sdk/svelte/menu`. Install and import both from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Put ordinary Menus inside the bar. Each one joins automatically — there is no
separate menubar trigger or item. Name the bar with `aria-label` when more than
one is on the page. Tab enters the bar once, then arrow keys move between menus.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Vertical"
  description="orientation=vertical moves between triggers with Up and Down, and opens each menu to the side. The arrow back closes it and returns to the trigger."
  source={menubarVerticalRaw}
  component={MenubarVertical}
/>

<DemoShow
  title="Controller and disabled"
  description="createMenubarController() moves focus into the bar or closes its open menu from anywhere — wire it to a shortcut like Alt+M. A disabled trigger stays focusable so people can still find it."
  source={menubarControllerAndDisabledRaw}
  component={MenubarControllerAndDisabled}
/>

<DemoShow
  title="No wrapping"
  description="loop=false stops the arrow keys at the first and last menu instead of wrapping around."
  source={menubarNoWrappingRaw}
  component={MenubarNoWrapping}
/>

</Section>

<Section id="variants" title="Variants">

Set `orientation` for the bar's direction and `modal` for how outside presses
behave while a menu is open.

<PropsTable caption="Menubar orientation" rows={orientationRows} />

<PropsTable caption="Menubar modal" rows={modalRows} />

Triggers inside the bar pick up the compact menubar look automatically: 32px
tall, no border, transparent until hovered or open. Pass `class` to a
`MenuTrigger` to override it. Menus in a bar always use the popover
presentation, never the sheet.

State attributes on the bar: `data-orientation`, `data-disabled`, `data-open`
while any of its menus is open. A trigger carries `data-open` only for its own
menu. Popups and items use the attributes and CSS variables on the Menu page.

</Section>

<Section id="api" title="API reference">

The bar itself takes the props below; its menus do not.

<PropsTable caption="Menubar" rows={menubarRows} />

<PropsTable caption="MenubarController" rows={controllerRows} />

<PropsTable caption="MenubarState" rows={stateRows} />

Menus, items, indicators and icons take exactly the props documented on the
Menu page. Each menu keeps its own `open` state and controller; the bar only
connects them. A menu taken over by another one in the bar closes with the
reason `submenu-switch`.

</Section>

<Section id="accessibility" title="Accessibility">

Follows the WAI-ARIA menubar pattern. The bar is a `menubar` and its triggers
are `menuitem` elements that open menus. It is a single tab stop: Tab lands on
the first trigger, and comes back to the one used last.

<PropsTable caption="Keyboard — on a trigger" rows={triggerKeyboardRows} />

<PropsTable caption="Keyboard — in an open menu" rows={menuKeyboardRows} />

- While a menu is open, pointing at another enabled trigger opens its menu instead. Crossing a trigger on the way into the open menu keeps the current one; resting on it switches.
- Pointing at a disabled trigger closes the open menu and opens nothing.
- Pointing at a trigger while every menu is closed opens nothing — a press or a key is still needed.
- A disabled trigger keeps `aria-disabled` and its place in the arrow-key order, so people can discover it. Set `disabled` on the bar to disable all of them at once.
- Name the bar with `aria-label` when the page has more than one, or when its purpose isn't obvious from the surrounding heading.
- Wire `controller.focus()` to an application shortcut so keyboard users can reach the menus without tabbing through the page.

</Section>
