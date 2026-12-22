<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ComboboxBasic from "../../demos/combobox/basic.svelte"
  import comboboxBasicRaw from "../../demos/combobox/basic.svelte?raw"
  import ComboboxControlled from "../../demos/combobox/controlled.svelte"
  import comboboxControlledRaw from "../../demos/combobox/controlled.svelte?raw"
  import ComboboxChips from "../../demos/combobox/chips.svelte"
  import comboboxChipsRaw from "../../demos/combobox/chips.svelte?raw"
  import ComboboxGroups from "../../demos/combobox/groups.svelte"
  import comboboxGroupsRaw from "../../demos/combobox/groups.svelte?raw"
  import ComboboxCreate from "../../demos/combobox/create.svelte"
  import comboboxCreateRaw from "../../demos/combobox/create.svelte?raw"
  import ComboboxChipsOverflow from "../../demos/combobox/chips-overflow.svelte"
  import comboboxChipsOverflowRaw from "../../demos/combobox/chips-overflow.svelte?raw"
  import ComboboxPlacement from "../../demos/combobox/placement.svelte"
  import comboboxPlacementRaw from "../../demos/combobox/placement.svelte?raw"
  import ComboboxStates from "../../demos/combobox/states.svelte"
  import comboboxStatesRaw from "../../demos/combobox/states.svelte?raw"
  import {
    rootRows,
    fieldRows,
    chipsRows,
    valueRows,
    contentRows,
    itemRows,
    indicatorRows,
    listRows,
    snippetStateRows,
  } from "../data/combobox"

  const installCode = `import {
  Combobox, ComboboxLabel, ComboboxInput, ComboboxTrigger,
  ComboboxContent, ComboboxList, ComboboxItem, ComboboxItemIndicator,
} from "@fractaldesign/negentropy-ui/combobox"`

  const usageCode = `<script lang="ts">
  import {
    Combobox, ComboboxLabel, ComboboxInput, ComboboxTrigger,
    ComboboxContent, ComboboxList, ComboboxItem, ComboboxItemIndicator,
    ComboboxEmpty,
  } from "@fractaldesign/negentropy-ui/combobox"
  import { Check, ChevronDown } from "@lucide/svelte"

  const frameworks = [
    { value: "next", label: "Next.js" },
    { value: "sveltekit", label: "SvelteKit" },
    { value: "nuxt", label: "Nuxt" },
    { value: "astro", label: "Astro" },
  ]
<\/script>

<div class="w-full max-w-72">
  <Combobox>
    <ComboboxLabel>Framework</ComboboxLabel>
    <div class="flex items-center gap-2">
      <ComboboxInput aria-label="Search frameworks" />
      <ComboboxTrigger aria-label="Show frameworks">
        <ChevronDown aria-hidden="true" />
      </ComboboxTrigger>
    </div>
    <ComboboxContent>
      <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
      <ComboboxList>
        {#each frameworks as item (item.value)}
          <ComboboxItem value={item.value} label={item.label}>
            {item.label}
            <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
          </ComboboxItem>
        {/each}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</div>`
</script>

<DemoShow
  title="Basic"
  description="Type to filter, arrow keys to move, Enter to choose. Matching ignores case and accents."
  source={comboboxBasicRaw}
  component={ComboboxBasic}
/>

<Section id="installation" title="Installation">

Combobox is part of Negentropy UI and wraps `@ui-sdk/svelte/combobox`. Import
the parts you need from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

The input and the trigger sit side by side; the content holds the list.
`ComboboxItem`'s `label` is what the field shows once chosen and what
filtering matches, so pass it whenever the item's content isn't plain text.
`ComboboxItemIndicator` renders only while its item is selected.

<CodeBlock code={usageCode} />

Focus stays in the input while the highlight moves, so the field needs a name:
use `ComboboxLabel`, or an `aria-label` when no label is visible. The native
`placeholder` attribute still works on `ComboboxInput` for a hint inside the
empty field, but it never names the field.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled value, text and open state"
  description="bind:value, bind:query and bind:open let a parent drive the combobox. itemToLabel names a value whose item isn't rendered."
  source={comboboxControlledRaw}
  component={ComboboxControlled}
/>

<DemoShow
  title="Multiple with chips"
  description="Each chosen value becomes a chip. Backspace in an empty field removes the last one; arrow keys move between chips."
  source={comboboxChipsRaw}
  component={ComboboxChips}
/>

<DemoShow
  title="Grouped search with select all"
  description="ComboboxItemText bolds what matched. Groups with no match hide, and select all covers the whole list or one group."
  source={comboboxGroupsRaw}
  component={ComboboxGroups}
/>

<DemoShow
  title="Create a value"
  description="ComboboxCreate appears while the text matches no label exactly. A Promise from onCreate marks it pending; a rejection shows its message."
  source={comboboxCreateRaw}
  component={ComboboxCreate}
/>

</Section>

<Section id="variants" title="Variants">

The popup is anchored to the input: it matches its width through
`--anchor-width`, never grows past `--available-height`, and scales from
`--transform-origin`. On small touch screens `presentation="auto"` turns it
into a sheet with the input in its header.

<DemoShow
  title="Chips that collapse"
  description="ComboboxChipsOverflow hides the chips that don't fit and counts them. A second ComboboxValue summarizes the selection in words."
  source={comboboxChipsOverflowRaw}
  component={ComboboxChipsOverflow}
/>

<DemoShow
  title="Placement and arrow"
  description="side, align and sideOffset move the popup; ComboboxArrow points back at the field and follows the side chosen after collision handling."
  source={comboboxPlacementRaw}
  component={ComboboxPlacement}
/>

<DemoShow
  title="Disabled, read-only, clear and a selection limit"
  description="A disabled combobox can't be focused; a read-only one keeps its value and stays focusable. maxSelected disables the rest once the limit is reached."
  source={comboboxStatesRaw}
  component={ComboboxStates}
/>

State attributes: `data-open`, `data-closed`, `data-highlighted`,
`data-selected`, `data-disabled`, `data-readonly`, `data-required`,
`data-presentation`, `data-modality`, `data-matched`, `data-pending`,
`data-has-icons`.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Combobox (root)" rows={rootRows} />

<PropsTable caption="ComboboxInput / ComboboxTrigger / ComboboxLabel" rows={fieldRows} />

<PropsTable caption="ComboboxChips / ComboboxChip / ComboboxChipRemove / ComboboxChipsOverflow" rows={chipsRows} />

<PropsTable caption="ComboboxValue / ComboboxValueIcon / ComboboxClear" rows={valueRows} />

<PropsTable caption="ComboboxContent / ComboboxArrow" rows={contentRows} />

<PropsTable caption="ComboboxItem" rows={itemRows} />

<PropsTable caption="ComboboxItemIndicator / ComboboxItemIcon / ComboboxCreate" rows={indicatorRows} />

<PropsTable
  caption="ComboboxList / ComboboxGroup / ComboboxGroupLabel / ComboboxSeparator / ComboboxEmpty / ComboboxStatus / ComboboxSelectAll / ComboboxItemText"
  rows={listRows}
/>

<PropsTable caption="Snippet state" rows={snippetStateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA combobox pattern with list autocomplete: the input has `role="combobox"`, points at the `listbox` it controls, and names the highlighted option through `aria-activedescendant` while focus stays in the field.
- Typing filters the options and opens the list; matching ignores case and accents. **ArrowDown** opens the list, then arrow keys move the highlight and skip disabled items. `loop=false` stops at either end.
- **Enter** chooses the highlighted item, puts its label in the input and closes the list. Clicking an item chooses it and keeps focus in the input. With `autoHighlight`, the first match is highlighted from the first keystroke.
- **Escape** closes the list and restores the selection's label; after deleting the text it brings the value back. Leaving the field with the text deleted keeps the value empty. **Tab** closes the list and moves on.
- With `multiple`, choosing toggles an item and keeps the list open. **Backspace** in an empty input removes the last chip, and **ArrowLeft**/**ArrowRight** move between chips, reversed in right-to-left text. Each remove button is named after its chip.
- `ComboboxSelectAll` reports a mixed state when only some of its items are selected, and is disabled when choosing them all would pass `maxSelected`.
- Groups are named by their `ComboboxGroupLabel`; separators are hidden from screen readers. `ComboboxItemIcon` is skipped by screen readers, typeahead and filtering.
- Result counts are announced after typing pauses, through `ComboboxStatus` or the page's shared live region; removing a chip is announced too. A slow `onCreate` says `pendingAnnouncement` after a second rather than passing in silence.
- The popup follows the input's inherited text direction, so right-to-left works without a provider. Icons marked `mirror` flip with it.
- A disabled combobox can't be focused and submits nothing; a read-only one stays focusable and submits its value, and its chips can't be removed. A disabled `<fieldset>` disables every combobox inside it.

</Section>
