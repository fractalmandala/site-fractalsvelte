<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import CommandBasic from "../../demos/command/basic.svelte"
  import commandBasicRaw from "../../demos/command/basic.svelte?raw"
  import CommandIcons from "../../demos/command/icons.svelte"
  import commandIconsRaw from "../../demos/command/icons.svelte?raw"
  import CommandShortcuts from "../../demos/command/shortcuts.svelte"
  import commandShortcutsRaw from "../../demos/command/shortcuts.svelte?raw"
  import CommandPages from "../../demos/command/pages.svelte"
  import commandPagesRaw from "../../demos/command/pages.svelte?raw"
  import CommandPalette from "../../demos/command/palette.svelte"
  import commandPaletteRaw from "../../demos/command/palette.svelte?raw"
  import CommandPending from "../../demos/command/pending.svelte"
  import commandPendingRaw from "../../demos/command/pending.svelte?raw"
  import CommandControlled from "../../demos/command/controlled.svelte"
  import commandControlledRaw from "../../demos/command/controlled.svelte?raw"
  import {
    variantRows,
    filterRows,
    rootRows,
    inputRows,
    listRows,
    itemRows,
    innerRows,
    groupRows,
    emptyStatusRows,
    pageRows,
    controllerRows,
  } from "../data/command"

  const installCode = `import {
  Command,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandGroupLabel,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandShortcut,
  CommandSeparator,
  CommandEmpty,
  CommandStatus,
  CommandPage,
  createCommandController,
} from "@fractaldesign/negentropy-ui/command"`

  const usageCode = `<script lang="ts">
  import { Search } from "@lucide/svelte"

  let ran = $state("")
<\/script>

<Command onAction={(value) => (ran = value)}>
  <div class="flex items-center gap-2 border-b border-line px-3 text-muted">
    <Search class="size-4 shrink-0" aria-hidden="true" />
    <CommandInput aria-label="Search commands" class="border-b-0 px-0" />
  </div>
  <CommandEmpty>No results found.</CommandEmpty>
  <CommandList>
    <CommandGroup>
      <CommandGroupLabel>Suggestions</CommandGroupLabel>
      <CommandItem value="calendar">Calendar</CommandItem>
      <CommandItem value="profile">Profile</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>

<p class="text-sm text-muted">Ran: {ran || "nothing yet"}</p>`
</script>

<DemoShow
  title="Basic"
  description="Type to filter, arrow keys to move, Enter to run. Focus never leaves the field."
  source={commandBasicRaw}
  component={CommandBasic}
/>

<Section id="installation" title="Installation">

Command is part of Negentropy UI and wraps `@ui-sdk/svelte/command`. Import the
parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The controller creator is re-exported so you can drive the list from anywhere.

</Section>

<Section id="usage" title="Usage">

The root is a combobox: `CommandInput` keeps focus while arrow keys move the
highlight through `CommandList`. Give the field an `aria-label`. Put
`CommandEmpty` outside the list, and group commands with `CommandGroup` and
`CommandGroupLabel`.

<CodeBlock code={usageCode} />

`onAction(value, details)` runs on Enter, a click or an item's shortcut. Return
a Promise to mark the command pending until it settles.

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Icons, keywords and matches"
  description="CommandItemText marks the matched letters. keywords adds words the search matches without showing them."
  source={commandIconsRaw}
  component={CommandIcons}
/>

<DemoShow
  title="Shortcuts"
  description="An item's shortcut runs it while the list is mounted, even when the search hides it. CommandShortcut prints the keys for the platform."
  source={commandShortcutsRaw}
  component={CommandShortcuts}
/>

<DemoShow
  title="Pages"
  description="An item with page opens a CommandPage. Backspace in an empty field goes back and restores the query typed there."
  source={commandPagesRaw}
  component={CommandPages}
/>

<DemoShow
  title="Command palette in a dialog"
  description="variant='bare' drops the frame so the dialog owns it. The trigger's shortcut opens the palette; running a command closes it."
  source={commandPaletteRaw}
  component={CommandPalette}
/>

<DemoShow
  title="Pending actions and status"
  description="Returning a Promise marks the command data-pending and aria-busy. CommandStatus is a polite live region for counts and loading."
  source={commandPendingRaw}
  component={CommandPending}
/>

<DemoShow
  title="Controlled and driven"
  description="bind:query and bind:value control the search and highlight; a controller reads and drives them from outside."
  source={commandControlledRaw}
  component={CommandControlled}
/>

</Section>

<Section id="variants" title="Variants">

`variant` chooses the framing and `filter` how typing narrows the list.

<PropsTable caption="Command variant" rows={variantRows} />

Both variants keep the focus ring: the root outlines itself with `outline-ring`
while the field inside has `:focus-visible`, so the whole palette reads as one
control.

<PropsTable caption="filter" rows={filterRows} />

State attributes for styling: `data-highlighted`, `data-disabled`,
`data-pending` and `data-has-icon` on items; `data-has-icons` on the list,
which the wrapper uses to line up items without an icon; `data-matched` on
item text; `data-mirror` on icons; `data-loading` on the root, empty and
status parts; `data-empty` on the empty part.

</Section>

<Section id="api" title="API reference">

The root owns the query, highlight, pages and action; the parts forward the
rest to the ui-sdk Command.

<PropsTable caption="Command (root)" rows={rootRows} />

<PropsTable caption="CommandInput" rows={inputRows} />

<PropsTable caption="CommandList" rows={listRows} />

<PropsTable caption="CommandItem" rows={itemRows} />

<PropsTable caption="CommandItemIcon, CommandItemText, CommandShortcut" rows={innerRows} />

<PropsTable caption="CommandGroup, CommandGroupLabel, CommandSeparator" rows={groupRows} />

<PropsTable caption="CommandEmpty and CommandStatus" rows={emptyStatusRows} />

<PropsTable caption="CommandPage" rows={pageRows} />

<PropsTable caption="createCommandController()" rows={controllerRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA combobox pattern with an always-expanded listbox. Focus stays in the field, which points at the highlighted command with `aria-activedescendant`.
- Name the field with `aria-label`. A command's text is its accessible name; when the content isn't plain text, set `label` for matching and `aria-label` for the name.
- **Typing** filters and highlights the best match. **ArrowDown/ArrowUp** move the highlight and wrap unless `loop=false`. **Home/End** stay in the field for the caret.
- **Enter** runs the highlighted command. **Escape** clears the search, then goes back a page. **Backspace** in an empty search goes back and restores that page's query.
- An item's `shortcut` runs it while the list is mounted, even when the search hides it, and sets `aria-keyshortcuts`. Inside a dialog, shortcuts run while it is open.
- Disabled commands are skipped by arrow keys and the pointer and carry `aria-disabled`.
- A pending command carries `data-pending`, `aria-busy` and `aria-disabled`, runs only once, and is announced after a second via `pendingAnnouncement`. Set that string in the page's language.
- Groups without a match hide; the rest keep their labels, which name the group for screen readers. `CommandGroupLabel` must sit inside a `CommandGroup`.
- The empty message is announced when it appears. `CommandStatus` is a polite live region for loading and result counts; without one, `announcement` speaks after typing pauses.
- Icons are skipped by screen readers, typeahead and filtering. Mark decorative icons `aria-hidden="true"`.
- In a dialog, give the dialog a title — visually hidden with `sr-only` is fine — so the palette is named. The dialog handles dismissal and returns focus to the trigger.

</Section>
