import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const variantRows: PropRow[] = [
  { name: "panel", type: "default", description: "A standalone palette: max-w-md, rounded-xl, border-line, bg-surface and a shadow." },
  { name: "bare", type: "string", description: "No frame, background or shadow, for embedding in a dialog that already provides them." },
]

export const filterRows: PropRow[] = [
  { name: '"fuzzy"', type: "default", description: "Matches the letters in order, across words, and ranks the best match first." },
  { name: '"contains"', type: "string", description: "Keeps commands whose text contains the query." },
  { name: '"startsWith"', type: "string", description: "Keeps commands whose text starts with the query." },
  { name: "false", type: "boolean", description: "Keeps every command; filter them yourself." },
  { name: "(item, query) => number", type: "function", description: "Your own scoring function. Higher scores rank first." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "string | null", description: "The highlighted command. Bind with bind:value. null highlights nothing." },
  { name: "defaultValue", type: "string | null", description: "Initial highlight when uncontrolled. Without it the first command is highlighted, with autoHighlight." },
  { name: "query", type: "string", description: "The search text, which filters the commands. Bind with bind:query." },
  { name: "defaultQuery", type: "string", description: "Initial search text when uncontrolled." },
  { name: "pages", type: "string[]", description: "The stack of open pages, first opened to current. Bind with bind:pages." },
  { name: "defaultPages", type: "string[]", default: "[]", description: "Pages open at first, when uncontrolled." },
  { name: "variant", type: '"panel" | "bare"', default: '"panel"', description: "Negentropy framing. bare drops it for dialog embedding." },
  { name: "onAction", type: "(value, details) => unknown", description: "Runs on Enter, a click or a shortcut. details.event is the click or key press. Return a Promise to mark the command pending." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when the highlight moves. details.index locates it for virtualized lists; details.cancel() stops the change." },
  { name: "onQueryChange", type: "(query, details) => void", description: "Runs when the search text wants to change. details.cancel() stops it." },
  { name: "onPagesChange", type: "(pages, details) => void", description: "Runs when a page opens or Backspace/Escape goes back. details.cancel() stops it." },
  { name: "onLoadMore", type: "() => void", description: "Runs when the highlight or scrolling reaches the last command, so the next page can load." },
  { name: "items", type: "CommandData", description: "Commands as data, rendered and ranked for you, with pages for entries that have items. Renders ui-sdk's own item parts, so compose explicit parts for full Negentropy styling." },
  { name: "emptyItems", type: "CommandData", description: "Shown instead of items on the first page while the search is empty, like recent commands. Needs items." },
  { name: "filter", type: "SearchFilter<string>", default: '"fuzzy"', description: "How typing narrows the list." },
  { name: "autoHighlight", type: "boolean", default: "true", description: "Highlight the first command, and the best match as the user types." },
  { name: "loop", type: "boolean", default: "true", description: "Arrow keys wrap from the last command to the first." },
  { name: "status", type: '"idle" | "loading" | "error"', description: "Whether results are loading or failed, for the empty and status parts." },
  { name: "announcement", type: "(change) => string | null", description: "What screen readers hear after typing pauses, when no CommandStatus is rendered. Return null for nothing." },
  { name: "pendingAnnouncement", type: "string", default: '"Loading"', description: "What screen readers hear once a command has been pending for a second. An empty string says nothing." },
  { name: "controller", type: "CommandController", description: "Read and drive the list from anywhere. Create one with createCommandController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason." },
]

export const inputRows: PropRow[] = [
  { name: "aria-label", type: "string", description: "Names the search field. Required for an accessible combobox." },
  { name: "class", type: "string", description: "Merged with the wrapper classes. The field is borderless apart from a bottom rule, so a surrounding row can own the divider." },
]

export const listRows: PropRow[] = [
  { name: "class", type: "string", description: "Merged with the wrapper classes: max-h-72, overflow-y-auto and overscroll-contain. The list hides itself while it holds no items." },
  { name: "children", type: "Snippet<[CommandListState]>", description: "Your commands. Without children, a data command renders its items here." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "string", description: "Identifies the command and is passed to onAction. Generated when omitted." },
  { name: "label", type: "string", description: "The text the search matches when the content isn't plain text. Not the accessible name — use aria-label for that." },
  { name: "keywords", type: "string[]", description: "More words the search matches." },
  { name: "disabled", type: "boolean", default: "false", description: "Keeps the command from running. Arrow keys and the pointer skip it." },
  { name: "shortcut", type: "string", description: 'A keyboard shortcut that runs the command while it is mounted, like "mod+p". Sets aria-keyshortcuts.' },
  { name: "page", type: "string", description: "The CommandPage value choosing this command opens." },
  { name: "index", type: "number", description: "Position among all visible commands, for virtualized lists. Sets aria-posinset and aria-setsize." },
  { name: "onSelect", type: "(event) => unknown", description: "Runs before onAction. event.preventDefault() skips onAction and the page. Return a Promise to mark it pending." },
]

export const innerRows: PropRow[] = [
  { name: "mirror", type: "boolean", default: "false", description: "CommandItemIcon only. Flips the icon in right-to-left text, for arrows and chevrons." },
  { name: "shortcut", type: "string", description: "CommandShortcut only. The keys to show. Inside a command it inherits the item's shortcut." },
  { name: "children", type: "Snippet<[State]>", description: "CommandItemText marks the matched pieces in <mark>; without text content it shows the command's label. CommandShortcut prints state.text." },
]

export const groupRows: PropRow[] = [
  { name: "children", type: "Snippet", description: "A group hides while none of its commands matches. Its label names it for screen readers and must sit inside a group." },
  { name: "class", type: "string", description: "Merged with the wrapper classes. Separators hide while the list is filtered." },
]

export const emptyStatusRows: PropRow[] = [
  { name: "children", type: "Snippet<[State]>", description: "CommandEmpty renders only while state.empty, and its message is announced when it appears. CommandStatus is always rendered; its content is yours, from state.status, state.loading and state.count." },
  { name: "placement", type: "—", description: "Put CommandEmpty outside CommandList. CommandStatus sits above the list as a polite live region." },
]

export const pageRows: PropRow[] = [
  { name: "value", type: "string", description: "The page's name, which an item's page opens. Leave it out for the first page. Renders no element." },
  { name: "children", type: "Snippet", description: "The commands shown while this page is on top." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue / setValue", type: "() => string | null / (value, options?) => boolean", description: "Read or move the highlight, scrolling it into view. Returns false when canceled or unchanged." },
  { name: "getQuery / setQuery", type: "() => string / (query, options?) => boolean", description: "Read or change the search text, which filters the commands." },
  { name: "getPages / setPages", type: "() => string[] / (pages, options?) => boolean", description: "Read or replace the stack of open pages." },
  { name: "push / pop", type: "(page, options?) => boolean / (options?) => boolean", description: "Open a page on top, or go back and restore the query typed there." },
  { name: "run", type: "(value?) => void", description: "Run a command as Enter would: the highlighted one, or the one with this value." },
  { name: "focus", type: "() => void", description: "Focus the search field." },
]
