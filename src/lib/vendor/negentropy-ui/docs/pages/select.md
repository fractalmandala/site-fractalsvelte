<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import SelectBasic from "../../demos/select/basic.svelte"
  import selectBasicRaw from "../../demos/select/basic.svelte?raw"
  import SelectControlled from "../../demos/select/controlled.svelte"
  import selectControlledRaw from "../../demos/select/controlled.svelte?raw"
  import SelectMultiple from "../../demos/select/multiple.svelte"
  import selectMultipleRaw from "../../demos/select/multiple.svelte?raw"
  import SelectSearchable from "../../demos/select/searchable.svelte"
  import selectSearchableRaw from "../../demos/select/searchable.svelte?raw"
  import SelectSizes from "../../demos/select/sizes.svelte"
  import selectSizesRaw from "../../demos/select/sizes.svelte?raw"
  import SelectStates from "../../demos/select/states.svelte"
  import selectStatesRaw from "../../demos/select/states.svelte?raw"
  import {
    sizeRows,
    rootRows,
    triggerRows,
    valueRows,
    contentRows,
    itemRows,
    indicatorRows,
    partRows,
    snippetStateRows,
  } from "../data/select"

  const installCode = `import {
  Select, SelectLabel, SelectTrigger, SelectValue,
  SelectContent, SelectItem, SelectItemIndicator,
} from "@fractaldesign/negentropy-ui/select"`

  const usageCode = `<script lang="ts">
  import {
    Select, SelectLabel, SelectTrigger, SelectValue,
    SelectContent, SelectItem, SelectItemIndicator,
  } from "@fractaldesign/negentropy-ui/select"
  import { Check, ChevronDown } from "@lucide/svelte"

  const roles = [
    { value: "viewer", label: "Viewer" },
    { value: "commenter", label: "Commenter" },
    { value: "editor", label: "Editor" },
    { value: "admin", label: "Admin" },
  ]
<\/script>

<div class="w-full max-w-64">
  <Select defaultValue="editor">
    <SelectLabel>Role</SelectLabel>
    <SelectTrigger>
      <SelectValue />
      <ChevronDown aria-hidden="true" />
    </SelectTrigger>
    <SelectContent>
      {#each roles as item (item.value)}
        <SelectItem value={item.value}>
          {item.label}
          <SelectItemIndicator>
            <Check aria-hidden="true" />
          </SelectItemIndicator>
        </SelectItem>
      {/each}
    </SelectContent>
  </Select>
</div>`
</script>

<DemoShow
  title="Basic"
  description="Open Role and choose another option. Typing on the closed trigger jumps to a match."
  source={selectBasicRaw}
  component={SelectBasic}
/>

<Section id="installation" title="Installation">

Select is part of Negentropy UI and wraps `@ui-sdk/svelte/select`. Import the
parts you need from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

Put the label, trigger and content inside the root. `SelectValue` shows the
chosen item's label in the trigger, and `SelectItemIndicator` renders only
while its item is selected. The trigger is a field, so it fills its container.

<CodeBlock code={usageCode} />

Nothing selected yet? Pass the root's `placeholder` string, or render
`SelectValue`'s children snippet and fall back on `state.label`, which is
empty for no selection.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled"
  description="bind:value and bind:open let a parent drive the select from outside."
  source={selectControlledRaw}
  component={SelectControlled}
/>

<DemoShow
  title="Multiple with select all"
  description="Choosing toggles an item and keeps the list open. maxLabels summarizes a long selection."
  source={selectMultipleRaw}
  component={SelectMultiple}
/>

<DemoShow
  title="Searchable groups"
  description="SelectInput filters the list while focus stays in the field. SelectItemText bolds what matched; groups with no match hide."
  source={selectSearchableRaw}
  component={SelectSearchable}
/>

</Section>

<Section id="variants" title="Variants">

`SelectTrigger` takes a `size`. The popup matches the trigger's width through
`--anchor-width` and never grows past the room left on screen.

<DemoShow
  title="Trigger sizes"
  description="sm, md and lg. The list inherits the trigger's text size."
  source={selectSizesRaw}
  component={SelectSizes}
/>

<DemoShow
  title="Disabled, read-only and disabled items"
  description="A disabled select can't be focused; a read-only one keeps its value and stays focusable. Denmark can't be chosen."
  source={selectStatesRaw}
  component={SelectStates}
/>

<PropsTable caption="SelectTrigger size" rows={sizeRows} />

State attributes: `data-open`, `data-closed`, `data-placeholder`,
`data-highlighted`, `data-selected`, `data-disabled`, `data-readonly`,
`data-required`, `data-presentation`, `data-modality`.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Select (root)" rows={rootRows} />

<PropsTable caption="SelectTrigger" rows={triggerRows} />

<PropsTable caption="SelectValue" rows={valueRows} />

<PropsTable caption="SelectContent" rows={contentRows} />

<PropsTable caption="SelectItem" rows={itemRows} />

<PropsTable caption="SelectItemIndicator / SelectItemIcon / SelectClear" rows={indicatorRows} />

<PropsTable
  caption="SelectLabel / SelectList / SelectGroup / SelectGroupLabel / SelectSeparator / SelectInput / SelectEmpty / SelectStatus / SelectItemText / SelectSelectAll / SelectValueIcon / SelectArrow"
  rows={partRows}
/>

<PropsTable caption="Snippet state" rows={snippetStateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA select-only combobox pattern: the trigger has `role="combobox"` and points at the popup, which is a `listbox`. `SelectLabel` names it; without a visible label give the trigger an `aria-label`.
- **Enter**, **Space** and **ArrowDown** open the list and focus the first item, or the selected one. Clicking the open trigger closes it.
- **ArrowUp**/**ArrowDown** move through the items and skip disabled ones; **Home** and **End** reach the first and last. `loop=false` stops at either end.
- **Enter** chooses the focused item, closes the list and returns focus to the trigger. **Space** chooses it. **Alt+ArrowUp** chooses and closes, as the APG asks. **Escape** closes without choosing.
- Typing on the closed trigger selects the next item that starts with the text, like a native select, and skips disabled items. With the list open, typing moves the highlight.
- With `multiple`, choosing toggles an item and keeps the list open. `SelectSelectAll` reports a mixed state when only some items are selected.
- With a `SelectInput`, opening focuses the search field, which is itself a combobox controlling the listbox. Arrow keys move the highlight while focus stays in the field; Home and End belong to the field. Enter chooses, Escape closes, and the search empties once the list closes.
- Groups are named by their `SelectGroupLabel`; separators are hidden from screen readers. Result counts are announced after typing pauses, through `SelectStatus` or the page's shared live region.
- The popup follows the trigger's inherited text direction, so right-to-left works without a provider. Icons marked `mirror` flip with it.
- A disabled select can't be focused and submits nothing; a read-only one stays focusable and submits its value. A disabled `<fieldset>` disables every select inside it.

</Section>
