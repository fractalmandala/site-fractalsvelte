<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import AutocompleteBasic from "../../demos/autocomplete/basic.svelte"
  import autocompleteBasicRaw from "../../demos/autocomplete/basic.svelte?raw"
  import AutocompleteControlled from "../../demos/autocomplete/controlled.svelte"
  import autocompleteControlledRaw from "../../demos/autocomplete/controlled.svelte?raw"
  import AutocompleteInlineComplete from "../../demos/autocomplete/inline-complete.svelte"
  import autocompleteInlineCompleteRaw from "../../demos/autocomplete/inline-complete.svelte?raw"
  import AutocompleteKeywords from "../../demos/autocomplete/keywords.svelte"
  import autocompleteKeywordsRaw from "../../demos/autocomplete/keywords.svelte?raw"
  import AutocompleteRecentSearches from "../../demos/autocomplete/recent-searches.svelte"
  import autocompleteRecentSearchesRaw from "../../demos/autocomplete/recent-searches.svelte?raw"
  import AutocompleteAsync from "../../demos/autocomplete/async.svelte"
  import autocompleteAsyncRaw from "../../demos/autocomplete/async.svelte?raw"
  import AutocompleteClearDemo from "../../demos/autocomplete/clear.svelte"
  import autocompleteClearRaw from "../../demos/autocomplete/clear.svelte?raw"
  import AutocompleteIcons from "../../demos/autocomplete/icons.svelte"
  import autocompleteIconsRaw from "../../demos/autocomplete/icons.svelte?raw"
  import AutocompleteSearchSubmit from "../../demos/autocomplete/search-submit.svelte"
  import autocompleteSearchSubmitRaw from "../../demos/autocomplete/search-submit.svelte?raw"
  import AutocompleteStates from "../../demos/autocomplete/states.svelte"
  import autocompleteStatesRaw from "../../demos/autocomplete/states.svelte?raw"
  import {
    rootRows,
    fieldRows,
    clearRows,
    contentRows,
    itemRows,
    itemTextRows,
    listRows,
    snippetStateRows,
  } from "../data/autocomplete"

  const installCode = `import {
  Autocomplete, AutocompleteLabel, AutocompleteInput,
  AutocompleteContent, AutocompleteList, AutocompleteItem, AutocompleteEmpty,
} from "@fractaldesign/negentropy-ui/autocomplete"`

  const usageCode = `<script lang="ts">
  import {
    Autocomplete, AutocompleteLabel, AutocompleteInput,
    AutocompleteContent, AutocompleteList, AutocompleteItem, AutocompleteEmpty,
  } from "@fractaldesign/negentropy-ui/autocomplete"

  const fruits = ["Apple", "Apricot", "Avocado", "Banana", "Blueberry", "Mango", "Peach"]
<\/script>

<div class="w-full max-w-72">
  <Autocomplete>
    <AutocompleteLabel>Favorite fruit</AutocompleteLabel>
    <AutocompleteInput />
    <AutocompleteContent>
      <AutocompleteEmpty>No fruits found.</AutocompleteEmpty>
      <AutocompleteList>
        {#each fruits as item (item)}
          <AutocompleteItem value={item}>{item}</AutocompleteItem>
        {/each}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
</div>`
</script>

<DemoShow
  title="Basic"
  description="Type to filter, arrow keys to move, Enter to fill in. The text stays what was typed when nothing matches."
  source={autocompleteBasicRaw}
  component={AutocompleteBasic}
/>

<Section id="installation" title="Installation">

Autocomplete is part of Negentropy UI and wraps
`@ui-sdk/svelte/autocomplete`. Import the parts you need from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

The field is the form control: whatever it holds submits under the root's
`name`, whether it was typed or chosen. `AutocompleteLabel` names the field,
and `AutocompleteItem`'s `value` is the text that fills it in.

<CodeBlock code={usageCode} />

Reach for `Autocomplete` when the text is the answer — a search box, a city, a
tag. Reach for `Combobox` when the answer is one of a fixed set of values and
the text is only a way to find it.

Pass `items` to let the root render and filter the list itself, and
`emptyItems` with `openOnFocus` to show recent searches before anything is
typed. The native `placeholder` attribute still works on
`AutocompleteInput` as a hint inside the empty field; it never names the
field, so keep a label or an `aria-label`.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled text and open state"
  description="bind:value and bind:open drive the field from outside. details.cancel() in onValueChange refuses a change — here, text longer than 12 characters."
  source={autocompleteControlledRaw}
  component={AutocompleteControlled}
/>

<DemoShow
  title="Inline completion"
  description="Type bl: the first match completes the text with the rest selected after the caret. ArrowRight or End accepts it, Backspace and Escape take it back out."
  source={autocompleteInlineCompleteRaw}
  component={AutocompleteInlineComplete}
/>

<DemoShow
  title="Keywords and marked matches"
  description="keywords add words filtering matches, so bug finds fix. AutocompleteItemText marks the part that matched."
  source={autocompleteKeywordsRaw}
  component={AutocompleteKeywords}
/>

<DemoShow
  title="Recent searches on focus"
  description="items as data renders the list for you. emptyItems shows a group while the field is empty, and openOnFocus opens it on focus."
  source={autocompleteRecentSearchesRaw}
  component={AutocompleteRecentSearches}
/>

<DemoShow
  title="Async suggestions"
  description="filter=false keeps what the server returned. status drives the loading message and aria-busy; onLoadMore asks for the next page."
  source={autocompleteAsyncRaw}
  component={AutocompleteAsync}
/>

</Section>

<Section id="variants" title="Variants">

The popup is anchored to the field: it matches its width through
`--anchor-width`, never grows past `--available-height`, and scales from
`--transform-origin`. With `presentation="auto"` it becomes a sheet on small
touch screens, and the field moves into the sheet's header.

<DemoShow
  title="Clear, trigger and arrow"
  description="AutocompleteClear empties the field and keeps focus in it. The trigger opens the whole list; the arrow follows the side chosen after collision handling."
  source={autocompleteClearRaw}
  component={AutocompleteClearDemo}
/>

<DemoShow
  title="Icons"
  description="AutocompleteItemIcon is skipped by screen readers, typeahead and filtering. mirror flips an icon that points a way in right-to-left text."
  source={autocompleteIconsRaw}
  component={AutocompleteIcons}
/>

<DemoShow
  title="Search box that submits"
  description="Enter with nothing highlighted runs onSubmit with the text as typed. submitOnSelect also submits when a suggestion is chosen."
  source={autocompleteSearchSubmitRaw}
  component={AutocompleteSearchSubmit}
/>

<DemoShow
  title="Disabled, read-only and required"
  description="A disabled field can't be focused and submits nothing; a read-only one keeps its text and stays focusable. Required blocks an empty submission."
  source={autocompleteStatesRaw}
  component={AutocompleteStates}
/>

State attributes: `data-open`, `data-closed`, `data-highlighted`,
`data-disabled`, `data-readonly`, `data-required`, `data-presentation`,
`data-modality`, `data-matched`, `data-loading`, `data-empty`,
`data-has-icons`.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Autocomplete (root)" rows={rootRows} />

<PropsTable caption="AutocompleteInput / AutocompleteTrigger / AutocompleteLabel" rows={fieldRows} />

<PropsTable caption="AutocompleteClear" rows={clearRows} />

<PropsTable caption="AutocompleteContent / AutocompleteArrow" rows={contentRows} />

<PropsTable caption="AutocompleteItem" rows={itemRows} />

<PropsTable caption="AutocompleteItemText / AutocompleteItemIcon" rows={itemTextRows} />

<PropsTable
  caption="AutocompleteList / AutocompleteGroup / AutocompleteGroupLabel / AutocompleteSeparator / AutocompleteEmpty / AutocompleteStatus"
  rows={listRows}
/>

<PropsTable caption="Snippet state" rows={snippetStateRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA combobox pattern with list autocomplete, and list-and-inline with `inlineComplete`. The field has `role="combobox"`, points at the `listbox` it controls, and names the highlighted suggestion through `aria-activedescendant` while focus stays in the field.
- The list is named by the field's label. Use `AutocompleteLabel`, or an `aria-label` when no label is visible.
- Typing opens the suggestions that match and leaves the text as typed, keeping the caret where it was. Text that matches nothing stays, with the empty message.
- Arrow keys move the highlight and skip disabled suggestions; **Enter** fills in the highlighted text and closes without submitting. Clicking a suggestion fills it in and keeps focus in the field. `loop=false` stops at either end.
- **Enter** with nothing highlighted submits the text as typed, through `onSubmit` and then the surrounding form. `required` blocks an empty submission with the browser's own message.
- **Escape** closes the suggestions and keeps the text; with inline completion it first takes the completion back out. **ArrowRight** and **End** accept a completion, and **Backspace** takes it out without completing again.
- The clear button empties the field and keeps focus in it. Groups are named by their `AutocompleteGroupLabel`; separators are hidden from screen readers, and `AutocompleteItemIcon` is skipped by screen readers, typeahead and filtering.
- Result counts are announced after typing pauses, through `AutocompleteStatus` or the page's shared live region. While results load, the list is `aria-busy`.
- The popup follows the field's inherited text direction, so right-to-left works without a provider. Icons marked `mirror` flip with it.
- A disabled field can't be focused or changed and submits nothing; a read-only one stays focusable and submits its text. A disabled `<fieldset>` disables every autocomplete inside it, and a form reset puts the default text back.

</Section>
