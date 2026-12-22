<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import NavigationMenuSiteNavigation from "../../demos/navigation-menu/site-navigation.svelte"
  import navigationMenuSiteNavigationRaw from "../../demos/navigation-menu/site-navigation.svelte?raw"
  import NavigationMenuVertical from "../../demos/navigation-menu/vertical.svelte"
  import navigationMenuVerticalRaw from "../../demos/navigation-menu/vertical.svelte?raw"
  import NavigationMenuClickOnlyAndControlled from "../../demos/navigation-menu/click-only-and-controlled.svelte"
  import navigationMenuClickOnlyAndControlledRaw from "../../demos/navigation-menu/click-only-and-controlled.svelte?raw"
  import NavigationMenuWithoutAViewport from "../../demos/navigation-menu/without-a-viewport.svelte"
  import navigationMenuWithoutAViewportRaw from "../../demos/navigation-menu/without-a-viewport.svelte?raw"
  import NavigationMenuOpeningFromAnywhere from "../../demos/navigation-menu/opening-from-anywhere.svelte"
  import navigationMenuOpeningFromAnywhereRaw from "../../demos/navigation-menu/opening-from-anywhere.svelte?raw"
  import {
    orientationRows,
    placementRows,
    rootRows,
    listItemRows,
    triggerRows,
    contentRows,
    linkRows,
    viewportIndicatorRows,
    controllerRows,
    keyboardRows,
  } from "../data/navigation-menu"

  const installCode = `import {
  NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger,
  NavigationMenuContent, NavigationMenuLink, NavigationMenuLinkIcon,
  NavigationMenuViewport, NavigationMenuIndicator,
} from "@fractaldesign/negentropy-ui/navigation-menu"`

  const usageCode = `<script lang="ts">
  import { ChevronDown } from "@lucide/svelte"
  import {
    NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger,
    NavigationMenuContent, NavigationMenuLink, NavigationMenuViewport,
  } from "@fractaldesign/negentropy-ui/navigation-menu"

  const components = [
    { title: "Menu", href: "/negentropy-ui/menu", description: "Actions from a button or a right-click." },
    { title: "Dialog", href: "/negentropy-ui/dialog", description: "A decision that interrupts the page." },
    { title: "Tabs", href: "/negentropy-ui/tabs", description: "One panel at a time, picked from a list." },
  ]
<\/script>

<NavigationMenu aria-label="Main">
  <NavigationMenuList>
    <NavigationMenuItem value="components">
      <NavigationMenuTrigger>Components <ChevronDown aria-hidden="true" /></NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul class="grid w-[24rem] grid-cols-2 gap-1">
          {#each components as page (page.title)}
            <li>
              <NavigationMenuLink href={page.href}>
                <span>{page.title}</span>
                <span data-slot="hint">{page.description}</span>
              </NavigationMenuLink>
            </li>
          {/each}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/" current>Overview</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport sideOffset={8} />
</NavigationMenu>`
</script>

<DemoShow
  title="Site navigation"
  description="Rest the pointer on a trigger to open its panel, or press it. Moving to another trigger switches at once. Tab from an open trigger moves into the panel."
  source={navigationMenuSiteNavigationRaw}
  component={NavigationMenuSiteNavigation}
/>

<Section id="installation" title="Installation">

Navigation Menu is part of Negentropy UI and wraps
`@ui-sdk/svelte/navigation-menu`. Install and import its parts from the npm
package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Each item holds a trigger and its panel, or a plain link. Give the navigation
an `aria-label`. The viewport holds the open panel and follows its size and
position, so every section shares one dropdown. This is the disclosure
navigation pattern — buttons that show groups of ordinary links. For a list of
actions, use a Menu instead.

<CodeBlock code={usageCode} />

A link with a `<span data-slot="hint">` inside it stacks its description under
its title. Set `current` on the link for the page being viewed: it gets
`aria-current="page"` and `data-current`.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Vertical"
  description="orientation=vertical moves between items with Up and Down and opens panels beside the bar. The chevron stays put instead of rotating."
  source={navigationMenuVerticalRaw}
  component={NavigationMenuVertical}
/>

<DemoShow
  title="Click only and controlled"
  description="openOnHover=false makes it a click-only menu, which suits touch. bind:value owns which panel is open, so a button elsewhere can open one."
  source={navigationMenuClickOnlyAndControlledRaw}
  component={NavigationMenuClickOnlyAndControlled}
/>

<DemoShow
  title="Without a viewport"
  description="Leave the viewport out and each panel is its own popup, placed against its trigger. The indicator sits under the open trigger, or under the current page's link while every panel is closed."
  source={navigationMenuWithoutAViewportRaw}
  component={NavigationMenuWithoutAViewport}
/>

<DemoShow
  title="Opening from anywhere"
  description="A controller opens, closes and focuses the navigation without controlling its value. Wire it to a command palette or a shortcut."
  source={navigationMenuOpeningFromAnywhereRaw}
  component={NavigationMenuOpeningFromAnywhere}
/>

</Section>

<Section id="variants" title="Variants">

`orientation` sets the bar's direction; placement applies to the viewport, or
to each content popup when there is no viewport.

<PropsTable caption="NavigationMenu orientation" rows={orientationRows} />

<PropsTable caption="Placement — viewport, or content without one" rows={placementRows} />

With a viewport, a panel renders inside it and the wrapper drops its own
border, background and shadow, so the viewport supplies them. Without one,
each panel keeps its popup styling. State attributes: `data-open`,
`data-closed`, `data-orientation`, `data-nested`, `data-side`, `data-align`,
`data-current`, `data-visible`, `data-motion` (`from-start`, `from-end`,
`to-start`, `to-end`), `data-starting-style`, `data-ending-style`,
`data-has-icon`, `data-has-icons`.

CSS variables: `--viewport-width` and `--viewport-height` size the viewport;
`--transform-origin` is where it opens from; `--available-height` caps a
panel's height. The indicator reads `--active-item-left`,
`--active-item-width`, `--active-item-top` and `--active-item-height`,
relative to its positioned ancestor — the wrapper makes the navigation that
ancestor.

</Section>

<Section id="api" title="API reference">

Every part forwards its native attributes plus the props below.

<PropsTable caption="NavigationMenu (root)" rows={rootRows} />

<PropsTable caption="NavigationMenuList / NavigationMenuItem" rows={listItemRows} />

<PropsTable caption="NavigationMenuTrigger" rows={triggerRows} />

<PropsTable caption="NavigationMenuContent" rows={contentRows} />

<PropsTable caption="NavigationMenuLink / NavigationMenuLinkIcon" rows={linkRows} />

<PropsTable caption="NavigationMenuViewport / NavigationMenuIndicator" rows={viewportIndicatorRows} />

<PropsTable caption="NavigationMenuController" rows={controllerRows} />

Every controller write takes an optional details object with a reason and an
event, passed to `onValueChange`. Reasons include `trigger-hover`, `trigger-press`, `link-press`, `escape-key`,
`outside-press`, `focus-out`, `find-in-page` and `imperative`.

</Section>

<Section id="accessibility" title="Accessibility">

Follows the WAI-ARIA disclosure navigation pattern: a `navigation` landmark
with a list of buttons that show and hide groups of ordinary links. Triggers
advertise their panel with `aria-expanded` and `aria-controls`. Name the
landmark with `aria-label`.

<PropsTable caption="Keyboard" rows={keyboardRows} />

- Keys pressed with a modifier, like Alt+Left for Back, are left to the browser.
- Touch screens have no hover: a tap on a trigger opens its panel and another tap closes it. Set `openOnHover` false for a click-only menu everywhere.
- Opening on hover leaves focus where it was, so a keyboard user's place is never stolen.
- Links are ordinary anchors: they keep their href, work with a modifier key to open a new tab, and are reachable by find in page with `hiddenUntilFound`.
- Put decorative icons in `NavigationMenuLinkIcon` so they stay out of the link's name. An icon-only link still needs an `aria-label`.
- The indicator is hidden from screen readers; it only marks the open trigger or the current page's link.
- Use a Menu for actions. A navigation menu is for links, and its panels are not focus traps.

</Section>
