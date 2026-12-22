<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ListboxBasic from "../../demos/listbox/basic.svelte"
  import listboxBasicRaw from "../../demos/listbox/basic.svelte?raw"
  import ListboxControlled from "../../demos/listbox/controlled.svelte"
  import listboxControlledRaw from "../../demos/listbox/controlled.svelte?raw"
  import ListboxMultiple from "../../demos/listbox/multiple.svelte"
  import listboxMultipleRaw from "../../demos/listbox/multiple.svelte?raw"
  import ListboxGroups from "../../demos/listbox/groups.svelte"
  import listboxGroupsRaw from "../../demos/listbox/groups.svelte?raw"
  import ListboxActivation from "../../demos/listbox/activation.svelte"
  import listboxActivationRaw from "../../demos/listbox/activation.svelte?raw"
  import ListboxObjectValues from "../../demos/listbox/object-values.svelte"
  import listboxObjectValuesRaw from "../../demos/listbox/object-values.svelte?raw"
  import ListboxHorizontal from "../../demos/listbox/horizontal.svelte"
  import listboxHorizontalRaw from "../../demos/listbox/horizontal.svelte?raw"
  import ListboxManual from "../../demos/listbox/manual.svelte"
  import listboxManualRaw from "../../demos/listbox/manual.svelte?raw"
  import ListboxScrollable from "../../demos/listbox/scrollable.svelte"
  import listboxScrollableRaw from "../../demos/listbox/scrollable.svelte?raw"
  import ListboxIcons from "../../demos/listbox/icons.svelte"
  import listboxIconsRaw from "../../demos/listbox/icons.svelte?raw"
  import ListboxControllerDemo from "../../demos/listbox/controller.svelte"
  import listboxControllerRaw from "../../demos/listbox/controller.svelte?raw"
  import ListboxStates from "../../demos/listbox/states.svelte"
  import listboxStatesRaw from "../../demos/listbox/states.svelte?raw"
  import ListboxForm from "../../demos/listbox/form.svelte"
  import listboxFormRaw from "../../demos/listbox/form.svelte?raw"
  import {
    orientationRows,
    rootRows,
    itemRows,
    indicatorRows,
    iconRows,
    groupRows,
    controllerRows,
    reasonRows,
    snippetStateRows,
  } from "../data/listbox"

  const installCode = `import {
  Listbox, ListboxItem, ListboxItemIndicator,
  ListboxItemIcon, ListboxGroup, ListboxGroupLabel, ListboxSeparator,
  createListboxController,
} from "@fractaldesign/negentropy-ui/listbox"`

  const usageCode = `<script lang="ts">
  import { Listbox, ListboxItem, ListboxItemIndicator } from "@fractaldesign/negentropy-ui/listbox"
  import { Field, FieldLabel, FieldDescription } from "@fractaldesign/negentropy-ui/field"
  import { Check } from "@lucide/svelte"

  const topics = [
    { value: "comments", label: "Comments" },
    { value: "mentions", label: "Mentions" },
    { value: "reactions", label: "Reactions" },
    { value: "sign-ins", label: "New sign-ins" },
    { value: "billing", label: "Billing" },
  ]
<\/script>

<div class="w-full max-w-64">
  <Field>
    <FieldLabel>Email me about</FieldLabel>
    <Listbox defaultValue="mentions">
      {#each topics as item (item.value)}
        <ListboxItem value={item.value}>
          {item.label}
          <ListboxItemIndicator>
            <Check aria-hidden="true" />
          </ListboxItemIndicator>
        </ListboxItem>
      {/each}
    </Listbox>
    <FieldDescription>Arrow keys choose as they move. The list stays in view.</FieldDescription>
  </Field>
</div>`
</script>

<DemoShow
  title="Basic"
  description="One option at a time. Arrow keys, Home, End and typing select as they move, and a Field label names the list."
  source={listboxBasicRaw}
  component={ListboxBasic}
/>

<Section id="installation" title="Installation">

Listbox is part of Negentropy UI and wraps `@ui-sdk/svelte/listbox`. Import the
parts you need from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

The root is the list itself: it renders a bordered, scrollable column, so there
is no trigger or popup to compose. Give it an accessible name with a
`FieldLabel`, `aria-label` or `aria-labelledby`, and give every option a unique
`value`. `ListboxItemIndicator` renders only while its option is selected.

<CodeBlock code={usageCode} />

Keep buttons, search fields and empty messages outside the root: its children
should be options, groups and separators. The list is capped at `max-h-72` and
scrolls on its own; pass `class` to change its height or width.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled value"
  description="bind:value owns the selection, so buttons elsewhere can change it. onValueChange reports why it changed."
  source={listboxControlledRaw}
  component={ListboxControlled}
/>

<DemoShow
  title="Multiple with ranges"
  description="A press or Space toggles an option. Shift selects a range from the last one chosen, and Ctrl or ⌘ with A selects everything, then clears."
  source={listboxMultipleRaw}
  component={ListboxMultiple}
/>

<DemoShow
  title="Groups"
  description="ListboxGroup and ListboxGroupLabel name a set of options; arrows move across groups and skip their labels. A range crosses them too."
  source={listboxGroupsRaw}
  component={ListboxGroups}
/>

<DemoShow
  title="Selection that follows focus"
  description="With multiple and activation=&quot;automatic&quot;, a press or an arrow replaces the selection and Ctrl or ⌘ adds to it, like a file list. The tinted row is the selection."
  source={listboxActivationRaw}
  component={ListboxActivation}
/>

<DemoShow
  title="Object values"
  description="items carries the collection as data. itemToValue gives each object a string identity, and isItemEqualToValue matches two objects that mean the same option."
  source={listboxObjectValuesRaw}
  component={ListboxObjectValues}
/>

</Section>

<Section id="variants" title="Variants">

The root styles itself from its own state: `data-orientation` turns the column
into a row of pills, `data-disabled` dims it and `data-readonly` gives it a
filled background. Options carry `data-selected` and `data-highlighted`, which
describe different rows when selection does not follow focus.

<DemoShow
  title="Horizontal"
  description="orientation=&quot;horizontal&quot; lays the options out in a row and switches to Left and Right. loop=false stops at either end; XL can't be chosen."
  source={listboxHorizontalRaw}
  component={ListboxHorizontal}
/>

<DemoShow
  title="Manual activation and deselectable"
  description="Left: arrows only browse, and Space, Enter or a press chooses. Right: pressing the chosen option again leaves nothing selected."
  source={listboxManualRaw}
  component={ListboxManual}
/>

<DemoShow
  title="Scrollable"
  description="27 options in a capped list. It opens scrolled to the chosen one without taking focus, and keys keep the focused row clear of the scroll padding. index places each row in the whole collection."
  source={listboxScrollableRaw}
  component={ListboxScrollable}
/>

<DemoShow
  title="Icons"
  description="ListboxItemIcon holds a leading icon and sets data-has-icons on the list. mirror flips the arrow in right-to-left text; the other icons picture a thing and stay as they are."
  source={listboxIconsRaw}
  component={ListboxIcons}
/>

<DemoShow
  title="Controller"
  description="createListboxController drives the list from buttons outside it: select every enabled option, clear, or move focus onto the row that holds the tab stop."
  source={listboxControllerRaw}
  component={ListboxControllerDemo}
/>

<DemoShow
  title="Disabled and read-only"
  description="A disabled list can't be focused or changed and submits nothing. A read-only one stays focusable, can be browsed, and still submits its value."
  source={listboxStatesRaw}
  component={ListboxStates}
/>

<DemoShow
  title="In a form"
  description="name submits one entry per selected option. required blocks the order until something is chosen, and Reset returns to defaultValue."
  source={listboxFormRaw}
  component={ListboxForm}
/>

<PropsTable caption="Root orientation" rows={orientationRows} />

State attributes — root: `data-orientation`, `data-disabled`, `data-readonly`,
`data-required`, `data-has-icons`; item: `data-selected`,
`data-highlighted`, `data-disabled`, `data-has-icon`; indicator:
`data-selected`; icon: `data-mirror`. Every part also has a `data-slot`, such
as `listbox-item`. Groups, group labels and separators have no state
attributes.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Listbox (root)" rows={rootRows} />

<PropsTable caption="ListboxItem" rows={itemRows} />

<PropsTable caption="ListboxItemIndicator" rows={indicatorRows} />

<PropsTable caption="ListboxItemIcon" rows={iconRows} />

<PropsTable caption="ListboxGroup / ListboxGroupLabel / ListboxSeparator" rows={groupRows} />

<PropsTable caption="createListboxController&lt;T, Multiple&gt;()" rows={controllerRows} />

<PropsTable caption="Change reasons" rows={reasonRows} />

<PropsTable caption="Snippet state" rows={snippetStateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA listbox pattern, with both of its keyboard models for several options. Every option says whether it is selected, and the list needs an accessible name: a `FieldLabel`, `aria-label` or `aria-labelledby`.
- The list is one tab stop with a roving focus. **Tab** lands on the last focused option, or the first selected or enabled one; **Shift+Tab** back into the list returns to the option focused last. Options take real DOM focus, so `focus-visible` works directly.
- The root forwards focus into the options, including when you press a Field label or the list's own padding. **Escape** leaves the selection alone and stays available to a dialog around the list.
- **ArrowUp**/**ArrowDown** move between options and skip disabled ones; **Home** and **End** reach the first and last. `loop=false` stops at either end. A horizontal list uses **Left** and **Right**, swapped in right-to-left text.
- Choosing one option: arrows, Home, End and typing select as they move, and a press selects. Typing several letters finds the option that starts with them. With `activation="manual"` keys only browse and **Space**, **Enter** or a press chooses. With `deselectable`, pressing the chosen option unselects it.
- Choosing several options: a press or **Space** toggles, and arrows move focus without changing the selection. **Shift** with a press, an arrow or Space selects a range from the last option chosen, keeping what was selected before the range began. **Ctrl/⌘+Shift+Home** or **End** extends the range to the first or last option, and **Ctrl/⌘+A** selects every enabled option, then clears.
- With `multiple` and `activation="automatic"`, a press or arrow replaces the selection, **Ctrl/⌘** adds one, and **Ctrl/⌘** with an arrow moves focus only. Taps and screen-reader presses toggle instead, since they have no modifier keys.
- Groups are named by their `ListboxGroupLabel`, which arrows skip; separators are hidden from screen readers. A disabled option sets `aria-disabled` and can still be focused, so it can be read.
- A long list scrolls the selected option into view without taking focus, and keeps the focused option clear of the list's scroll padding. Each rendered option's `index` sets `aria-posinset` and `aria-setsize` for a virtualized list.
- A disabled list can't be focused and submits nothing; a read-only one can be browsed, keeps its value and submits it. `required` blocks submission until a value is selected, a form reset returns to `defaultValue`, and a disabled `<fieldset>` disables the list inside it.
- The list follows the inherited text direction, so right-to-left works without a provider: the indicator sits at the row's end and icons marked `mirror` flip with it.

</Section>
