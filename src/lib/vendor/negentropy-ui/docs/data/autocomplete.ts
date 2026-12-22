import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const rootRows: PropRow[] = [
  { name: "value", type: "string", description: "The text. Bind with bind:value to control it; the text itself is the value, chosen or typed." },
  { name: "defaultValue", type: "string", description: "The text at first, when uncontrolled. A form reset returns to it." },
  { name: "open", type: "boolean", description: "Whether the suggestions are open. Bind with bind:open to control them." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the suggestions start open, when uncontrolled." },
  { name: "items", type: "ListData<string>", description: "The suggestions as data. Renders the list for you and filters it without rendering every one. Groups are { type: \"group\", label, items }." },
  { name: "emptyItems", type: "ListData<string>", description: "Suggestions shown instead of items while the field is empty, like recent searches. Needs items, and openOnFocus to show them on focus." },
  { name: "filter", type: "SearchFilter<string>", default: '"contains"', description: 'How typing narrows the suggestions: "contains", "startsWith", "fuzzy", a function of the item and text, or false for results a server already filtered.' },
  { name: "inlineComplete", type: "boolean", default: "false", description: "Whether typing completes the text with the first suggestion that starts with it, the rest selected after the caret. ArrowRight or End accepts it; Backspace and Escape take it back out." },
  { name: "autoHighlight", type: "boolean", default: "false", description: "Whether the first suggestion is highlighted while typing, so Enter chooses it." },
  { name: "openOnFocus", type: "boolean", default: "false", description: "Whether the suggestions open when the field gets focus, even before anything is typed." },
  { name: "submitOnSelect", type: "boolean", default: "false", description: "Whether choosing a suggestion submits, like a search box: onSubmit runs, then the form submits." },
  { name: "status", type: "AsyncOptionsStatus", default: '"idle"', description: "Whether results are loading or failed, for the empty and status parts. Sets aria-busy on the list while loading." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap from the last suggestion to the first." },
  { name: "modal", type: 'boolean | "pointer"', default: "false", description: '"pointer" shields the page from presses; true also locks scroll and makes it inert; false lets outside presses through. Defaults to true while it presents as a sheet.' },
  { name: "presentation", type: '"auto" | "popover" | "sheet"', default: '"popover"', description: "How the suggestions present. sheet slides up from the bottom with the field in its header and can be swiped away; auto does that on small touch screens." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the field like a native input: it can't be focused or changed, and its text isn't submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Keeps the field focusable and its text submitted, but stops changes." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission while the field is empty, with the browser's own message." },
  { name: "name", type: "string", description: "The name the text submits under." },
  { name: "form", type: "string", description: "The id of a form to belong to, when the field isn't inside that form." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape, an outside press, focus or the window leaving, back, the screen reader's escape and a sheet's swipe can close the suggestions." },
  { name: "controller", type: "AutocompleteController", description: "Opens, closes, reads and sets the autocomplete from anywhere. Create one with createAutocompleteController()." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the suggestions into this element instead of in place." },
  { name: "announcement", type: "(change: ListAnnouncement) => string | null", description: "What screen readers hear after typing pauses, when no AutocompleteStatus is rendered. Return null for silence." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when the text wants to change: typing, choosing a suggestion, a Clear part, a form reset or a controller. details.cancel() keeps it as it was." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when the suggestions want to open or close. details.reason says why; details.cancel() stops it." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs once the suggestions have finished opening or closing, after any animation." },
  { name: "onSubmit", type: "(value, { event }) => void", description: "Runs with the text when Enter is pressed with nothing highlighted, or after choosing one with submitOnSelect. The form submits next unless event.preventDefault() is called." },
  { name: "onHighlight", type: "(value, { index, event }) => void", description: "Runs when the highlight moves, with the suggestion's index among the visible ones." },
  { name: "onLoadMore", type: "() => void", description: "Runs when the highlight or scrolling reaches the last suggestion, so the next page can load." },
  { name: "onDismissAttempt", type: "({ reason, event }) => void", description: "Runs when dismissible refused a dismissal made on purpose: Escape, an outside press, back, the screen reader's escape or a swipe." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason to the console, in development builds." },
]

export const fieldRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
  { name: "children", type: "Snippet<[AutocompleteInputState]>", description: "AutocompleteInput and AutocompleteTrigger receive open, disabled, readOnly and required. AutocompleteLabel takes plain content." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
  { name: "type", type: "string", description: 'AutocompleteInput only: the native input type, like "search". The wrapper hides the browser\'s own search cancel button.' },
  { name: "aria-label", type: "string", description: "Names the field when no AutocompleteLabel is visible." },
  { name: "placeholder", type: "string", description: "AutocompleteInput only: the native hint shown while the field is empty. It is not the accessible name." },
  { name: "disabled", type: "boolean", description: "AutocompleteTrigger only: stops the button from opening the suggestions." },
]

export const clearRows: PropRow[] = [
  { name: "keepMounted", type: "boolean", default: "false", description: "Whether the button stays in the page while the field is empty." },
  { name: "aria-label", type: "string", description: "Required in practice: name the button, as in Clear fruit." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
  { name: "children", type: "Snippet<[AutocompleteClearState]>", description: "Content. Receives disabled, which is true while the field is disabled or read-only." },
]

export const contentRows: PropRow[] = [
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Which side of the field the suggestions open on. Flips when there isn't room." },
  { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "How the suggestions line up with the field along that side. start and end follow the reading direction." },
  { name: "sideOffset", type: "number", default: "4", description: "Gap between the field and the suggestions, in pixels." },
  { name: "alignOffset", type: "number", default: "0", description: "Shift along the field, in pixels." },
  { name: "collisionPadding", type: "number", default: "0", description: "Space to keep from the viewport edges, in pixels." },
  { name: "arrowPadding", type: "number", description: "Space to keep between the arrow and the popup's corners, in pixels." },
  { name: "anchor", type: "string | Anchor | null", description: "Positions the popup against this instead of the field: an element, a selector, or a point like { x, y }." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Whether the suggestions stay in the page, hidden, while closed." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element instead of in place." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "string", description: "Required. Identifies the suggestion; choosing it fills the field with its label, or with this when there's none." },
  { name: "label", type: "string", description: "The text the field gets and filtering matches, when the content isn't plain text. Not the accessible name: use aria-label for that." },
  { name: "keywords", type: "string[]", description: 'More words filtering matches, like ["bug", "patch"] for fix.' },
  { name: "disabled", type: "boolean", default: "false", description: "Keeps the suggestion from being chosen. Arrow keys skip it." },
  { name: "index", type: "number", description: "The suggestion's position among all visible ones, for virtualized lists. Sets aria-posinset and aria-setsize." },
]

export const itemTextRows: PropRow[] = [
  { name: "mirror", type: "boolean", default: "false", description: "AutocompleteItemIcon: flips the icon horizontally in right-to-left text, for icons that point a way." },
  { name: "class", type: "string", description: "Extra classes merged onto the span." },
  { name: "children", type: "Snippet<[AutocompleteItemTextState]>", description: "AutocompleteItemText: without content it shows the suggestion's label with the matched part in a mark; with text content it marks that instead." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
]

export const listRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
  { name: "children", type: "Snippet", description: "Content. AutocompleteList falls back to rendering the root's items data; AutocompleteEmpty and AutocompleteStatus receive their state." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
]

export const snippetStateRows: PropRow[] = [
  { name: "AutocompleteInput / AutocompleteTrigger", type: "{ open, disabled, readOnly, required }", description: "Whether the suggestions are open and what the field refuses." },
  { name: "AutocompleteContent / AutocompleteList", type: "{ open, presentation, items, status }", description: "items holds the visible suggestions, for rendering a virtualized list yourself." },
  { name: "AutocompleteItem", type: "{ highlighted, disabled }", description: "Whether the suggestion is highlighted, and whether it can't be chosen. There is no selected state: the text is the value." },
  { name: "AutocompleteItemText", type: "{ segments, matched }", description: "The text in pieces, each marked when it matched." },
  { name: "AutocompleteItemIcon", type: "{ mirror }", description: "Whether it flips in right-to-left text." },
  { name: "AutocompleteEmpty", type: "{ loading, empty, query }", description: "Whether results load, nothing matches, and the text filtering the list." },
  { name: "AutocompleteStatus", type: "{ status, loading, count }", description: "Whether results load or failed, and how many suggestions are visible." },
  { name: "AutocompleteClear / AutocompleteArrow", type: "{ disabled } / { open }", description: "Whether the field refuses changes, and whether the suggestions are open." },
]
