<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import TriggerMenuMentions from "../../demos/trigger-menu/mentions.svelte"
  import triggerMenuMentionsRaw from "../../demos/trigger-menu/mentions.svelte?raw"
  import TriggerMenuSeveralTriggers from "../../demos/trigger-menu/several-triggers.svelte"
  import triggerMenuSeveralTriggersRaw from "../../demos/trigger-menu/several-triggers.svelte?raw"
  import TriggerMenuComposedItems from "../../demos/trigger-menu/composed-items.svelte"
  import triggerMenuComposedItemsRaw from "../../demos/trigger-menu/composed-items.svelte?raw"
  import TriggerMenuCommandsWithArguments from "../../demos/trigger-menu/commands-with-arguments.svelte"
  import triggerMenuCommandsWithArgumentsRaw from "../../demos/trigger-menu/commands-with-arguments.svelte?raw"
  import TriggerMenuControlled from "../../demos/trigger-menu/controlled.svelte"
  import triggerMenuControlledRaw from "../../demos/trigger-menu/controlled.svelte?raw"
  import {
    triggerRuleRows,
    placementRows,
    rootRows,
    itemsDataRows,
    argumentRows,
    inputRows,
    contentListRows,
    itemRows,
    utilityRows,
    groupRows,
    controllerRows,
    keyboardRows,
  } from "../data/trigger-menu"

  const installCode = `import {
  TriggerMenu, TriggerMenuInput, TriggerMenuContent, TriggerMenuList,
  TriggerMenuItem, TriggerMenuItemIcon, TriggerMenuGroup, TriggerMenuGroupLabel,
  TriggerMenuSeparator, TriggerMenuEmpty, TriggerMenuStatus, TriggerMenuHint,
} from "@fractaldesign/negentropy-ui/trigger-menu"`

  const usageCode = `<script lang="ts">
  import {
    TriggerMenu, TriggerMenuInput, TriggerMenuStatus,
  } from "@fractaldesign/negentropy-ui/trigger-menu"
  const people = [
    { value: "hollis", label: "Hollis Grant" },
    { value: "ines", label: "Inès Moreau" },
    { value: "kofi", label: "Kofi Mensah" },
  ]
  let chosen = $state("none")
<\/script>

<TriggerMenu
  triggers={[{ char: "@", type: "mention", items: people }]}
  onSelect={(value) => (chosen = value)}
>
  <label class="flex w-full max-w-md flex-col gap-1.5 text-sm font-medium text-fg">
    Message
    <TriggerMenuInput />
  </label>
  <div class="sr-only"><TriggerMenuStatus /></div>
</TriggerMenu>
<p class="text-sm text-muted">Inserted {chosen}</p>`
</script>

<DemoShow
  title="Mentions"
  description="Type @ and a name. The list opens at the caret, narrows as you type, and Enter inserts the highlighted person. Focus never leaves the field."
  source={triggerMenuMentionsRaw}
  component={TriggerMenuMentions}
/>

<Section id="installation" title="Installation">

Trigger Menu is part of Negentropy UI and wraps
`@ui-sdk/svelte/trigger-menu`. Install and import its parts from the npm
package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Give the root its `triggers` and a `TriggerMenuInput` to type in. With no
`TriggerMenuContent` among its direct children, the menu renders the current
trigger's items for you. Always render a `TriggerMenuStatus`, visually hidden,
so counts and loading are announced without moving focus out of the field.

<CodeBlock code={usageCode} />

Choosing an item replaces the trigger and the query with the item's `label` and
a space, so `@ho` becomes `@Hollis Grant `.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Several triggers"
  description="@ lists people, / lists commands only at the start of the text, and # loads channels from a function. A newer query aborts the older load."
  source={triggerMenuSeveralTriggersRaw}
  component={TriggerMenuSeveralTriggers}
/>

<DemoShow
  title="Composed items"
  description="Compose the list yourself for icons, groups, hints and disabled items. keywords adds words to match, and an item's own onSelect can insert something else."
  source={triggerMenuComposedItemsRaw}
  component={TriggerMenuComposedItems}
/>

<DemoShow
  title="Commands with arguments"
  description="TriggerMenuHint shows what is left to type at the caret. Tab accepts a suggestion and moves to the next argument; Enter finishes once only optional ones remain."
  source={triggerMenuCommandsWithArgumentsRaw}
  component={TriggerMenuCommandsWithArguments}
/>

<DemoShow
  title="Controlled"
  description="bind:open owns the popup state, and onOpenChange says why it changed. Escape dismisses the match; Control+J reopens it with the caret still inside."
  source={triggerMenuControlledRaw}
  component={TriggerMenuControlled}
/>

</Section>

<Section id="variants" title="Variants">

Each trigger is a rule for when it matches; the popup places itself at the
caret.

<PropsTable caption="Trigger rule" rows={triggerRuleRows} />

<PropsTable caption="TriggerMenuContent placement" rows={placementRows} />

The popup carries `data-trigger`, so each trigger's list can look different —
commands in a monospace font, for example. Items show `data-highlighted` and
`data-disabled`, and `data-has-icon` when they hold an icon; the list shows
`data-has-icons` while any item has one. A loading list is marked `aria-busy`.
CSS variables: `--anchor-width`, `--available-height`, `--transform-origin`,
`--arrow-offset`. The wrapper copies `--available-height` into
`--list-height` on the popup, because it does not inherit, and the list reads
it for its maximum height.

</Section>

<Section id="api" title="API reference">

Every part forwards its native attributes plus the props below.

<PropsTable caption="TriggerMenu (root)" rows={rootRows} />

<PropsTable caption="Items as data" rows={itemsDataRows} />

<PropsTable caption="TriggerArgument" rows={argumentRows} />

<PropsTable caption="TriggerMenuInput" rows={inputRows} />

<PropsTable caption="TriggerMenuContent / TriggerMenuList" rows={contentListRows} />

<PropsTable caption="TriggerMenuItem" rows={itemRows} />

<PropsTable caption="TriggerMenuItemIcon / TriggerMenuHint / TriggerMenuStatus / TriggerMenuEmpty" rows={utilityRows} />

<PropsTable caption="TriggerMenuGroup / TriggerMenuGroupLabel / TriggerMenuSeparator / TriggerMenuItems" rows={groupRows} />

<PropsTable caption="TriggerMenuController" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

Focus stays in the field while the arrow keys move the highlight. A `textarea`
stays a textbox — the only role ARIA allows it — and points at the list with
`aria-controls` and, after an arrow key, `aria-activedescendant`. An `input` is
a combobox with `aria-expanded`.

<PropsTable caption="Keyboard" rows={keyboardRows} />

- Render a `TriggerMenuStatus`: visually hidden beside the field, or at the top of the list. Counts and loading are announced through it, never through the field.
- Give the field a visible label or an `aria-label`. A wrapping `label` element names it without any extra wiring.
- Put icons in `TriggerMenuItemIcon` so they stay out of the item's name, out of filtering and out of the inserted text. An icon-only item still needs an `aria-label`.
- A composed disabled item can be highlighted but not chosen; a disabled data item is skipped by the keyboard, as in a native select.
- `autoHighlight` is visual only: screen readers hear about the highlight once an arrow key moves it, so typed characters keep being echoed.
- Queries match Unicode letters and ignore accents, so typing `Ines` finds Inès.
- Inside a Token Input, leave out `TriggerMenuInput`: the menu suggests into the token input instead.

</Section>
