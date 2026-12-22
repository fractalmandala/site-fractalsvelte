import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const rootRows: PropRow[] = [
  { name: "value", type: "T | T[] | null", description: "The selected value, or values with multiple. Bind with bind:value to control. null selects nothing." },
  { name: "defaultValue", type: "T | T[] | null", description: "The value selected at first, when uncontrolled. A form reset returns to it." },
  { name: "multiple", type: "boolean", default: "false", description: "Whether several items can be selected. The value is then a list, the list stays open as items toggle, and the input empties after each choice." },
  { name: "query", type: "string", description: "The input's text, which filters the list. Bind with bind:query. Choosing an item sets it to the item's label, or empties it with multiple." },
  { name: "defaultQuery", type: "string", description: "The input's text at first, when uncontrolled. Defaults to the selected item's label." },
  { name: "open", type: "boolean", description: "Whether the list is open. Bind with bind:open to control." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the list starts open, when uncontrolled." },
  { name: "items", type: "ListData<T>", description: "The items as data. Renders the list for you and filters it without rendering every item." },
  { name: "emptyItems", type: "ListData<T>", description: "Items shown instead of items while the input is empty, like recent choices. Needs items." },
  { name: "filter", type: "ListFilter<T>", default: '"contains"', description: 'How typing narrows the list: "contains", "startsWith", a function of the item and text whose numeric result also sorts data items, or false for results a server already filtered.' },
  { name: "autoHighlight", type: 'boolean | "always"', description: "Whether the first match is highlighted while typing, so Enter chooses it. \"always\" also highlights the selected item, or the first, when the list opens." },
  { name: "maxSelected", type: "number", description: "With multiple, how many items can be selected. Once reached, the other items are disabled." },
  { name: "keepQuery", type: "boolean", description: "With multiple, whether the input keeps its text after an item is chosen." },
  { name: "allowCustomValue", type: "boolean", description: "Whether text that matches no item becomes the value: on Enter with nothing highlighted, or, without multiple, when the list closes." },
  { name: "status", type: "AsyncOptionsStatus", default: '"idle"', description: "Whether results are loading or failed. Sets aria-busy on the list while loading." },
  { name: "itemToValue", type: "(value: T) => string", description: "The string an item's value submits as and is identified by, for object values." },
  { name: "itemToLabel", type: "(value: T) => string", description: "The text a value shows, for values whose item isn't rendered, like async results." },
  { name: "isItemEqualToValue", type: "(itemValue: T, value: T) => boolean", description: "Whether an item's value is the selected value, for object values that aren't the same object." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap from the last item to the first." },
  { name: "modal", type: 'boolean | "pointer"', default: '"pointer"', description: '"pointer" shields the page from presses; true also locks scroll and makes it inert; false lets outside presses through.' },
  { name: "presentation", type: '"auto" | "popover" | "sheet"', default: '"popover"', description: "How the list presents. sheet slides up from the bottom with the input in its header and can be swiped away; auto does that on small touch screens." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the combobox like a native input: it can't be focused or changed, and the value isn't submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Keeps the combobox focusable and its value submitted, but stops changes." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission until a value is selected, with the browser's own message." },
  { name: "name", type: "string", description: "The name the value submits under. Without one, the combobox submits nothing." },
  { name: "form", type: "string", description: "The id of a form to belong to, when the combobox isn't inside that form." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape, an outside press, focus or the window leaving, back and a sheet's swipe can close the list." },
  { name: "controller", type: "ComboboxController", description: "Opens, closes, reads and sets the combobox from anywhere. Create one with createComboboxController()." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element instead of in place." },
  { name: "announcement", type: "(change: ListAnnouncement) => string | null", description: 'What screen readers hear after typing pauses, when no ComboboxStatus is rendered, and when a chip is removed. Receives { type: "results", count, query, loading } or { type: "removed", label }.' },
  { name: "pendingAnnouncement", type: "string", description: "What screen readers hear once ComboboxCreate's onCreate has been pending for a second. Set it in the page's language; an empty string says nothing." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when a user, a form reset or a controller wants to change the value. details.reason says why; details.cancel() stops it." },
  { name: "onQueryChange", type: "(query, details) => void", description: "Runs when the input's text wants to change: typing, choosing an item, or closing with text that wasn't chosen." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when the list wants to open or close. details.cancel() stops it." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs once the list has finished opening or closing, after any animation." },
  { name: "onHighlight", type: "(value, { index, event }) => void", description: "Runs when the highlight moves, with the item's index among the visible items." },
  { name: "onLoadMore", type: "() => void", description: "Runs when the highlight or scrolling reaches the last item, so the next page can load." },
  { name: "onDismissAttempt", type: "({ reason, event }) => void", description: "Runs when dismissible refused a dismissal made on purpose: Escape, an outside press, back or a swipe." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason to the console, in development builds." },
]

export const fieldRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
  { name: "children", type: "Snippet<[ComboboxInputState]>", description: "ComboboxInput and ComboboxTrigger receive open, disabled, readOnly and required. ComboboxLabel takes plain content." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
  { name: "aria-label", type: "string", description: "Names the field when no ComboboxLabel is visible. The trigger is kept out of the tab order while the input sits beside it." },
  { name: "placeholder", type: "string", description: "ComboboxInput only: the native hint shown while the field is empty. It is not the accessible name." },
  { name: "disabled", type: "boolean", description: "ComboboxTrigger only: stops the button from opening the list." },
]

export const chipsRows: PropRow[] = [
  { name: "value", type: "T", description: "Required on ComboboxChip and ComboboxChipRemove: the selected value the chip stands for." },
  { name: "class", type: "string", description: "Extra classes merged onto the element. ComboboxChips also styles the input inside it." },
  { name: "children", type: "Snippet<[ComboboxChipState]>", description: "ComboboxChip receives value, label and disabled; ComboboxChipsOverflow receives count and the hidden labels." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
  { name: "aria-label", type: "string", description: "Name each remove button after its chip, as in Remove France." },
]

export const valueRows: PropRow[] = [
  { name: "maxLabels", type: "number", description: 'ComboboxValue: with multiple, how many labels its state.label joins before the rest are counted, as in "France, Chile and 2 more".' },
  { name: "getMoreLabel", type: "(count: number) => string", default: "(count) => `${count} more`", description: "ComboboxValue: the words for the labels past maxLabels." },
  { name: "children", type: "Snippet<[ComboboxValueState]>", description: "ComboboxValue renders no element of its own: without children it writes state.label, with children it renders them from value, labels and label." },
  { name: "keepMounted", type: "boolean", default: "false", description: "ComboboxClear: stays in the page while there's nothing to clear." },
  { name: "class", type: "string", description: "ComboboxValueIcon and ComboboxClear: extra classes. ComboboxValueIcon takes no children and shows the selected item's icon." },
]

export const contentRows: PropRow[] = [
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Which side of the input the list opens on. Flips when there isn't room." },
  { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "How the list lines up with the input along that side. start and end follow the reading direction." },
  { name: "sideOffset", type: "number", default: "4", description: "Gap between the input and the list, in pixels." },
  { name: "alignOffset", type: "number", default: "0", description: "Shift along the input, in pixels." },
  { name: "collisionPadding", type: "number", default: "0", description: "Space to keep from the viewport edges, in pixels." },
  { name: "arrowPadding", type: "number", description: "Space to keep between the arrow and the popup's corners, in pixels." },
  { name: "anchor", type: "string | Anchor | null", description: "Positions the popup against this instead of the input: an element, a selector, or a point like { x, y }." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Whether the list stays in the page, hidden, while closed." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element instead of in place." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "T", description: "Required. What the value becomes when the item is chosen. A string, or any value with itemToValue." },
  { name: "label", type: "string", description: "The text the input shows once chosen and filtering matches, when the content isn't plain text. Not the accessible name: use aria-label for that." },
  { name: "keywords", type: "string[]", description: 'More words filtering matches, like ["deutschland"] for Germany.' },
  { name: "disabled", type: "boolean", default: "false", description: "Keeps the item from being chosen. The keyboard and the pointer skip it." },
  { name: "index", type: "number", description: "The item's position among all visible items, for virtualized lists. Sets aria-posinset and aria-setsize." },
]

export const indicatorRows: PropRow[] = [
  { name: "keepMounted", type: "boolean", default: "false", description: "ComboboxItemIndicator: stays in the page while its item isn't selected, so both states can be styled or animated." },
  { name: "mirror", type: "boolean", default: "false", description: "ComboboxItemIcon: flips the icon horizontally in right-to-left text, for icons that point a way." },
  { name: "onCreate", type: "(query: string) => unknown", description: "ComboboxCreate: runs with the input's text when the option is chosen. It doesn't change the value by itself. Return a Promise to mark the option pending until it settles." },
  { name: "minLength", type: "number", description: "ComboboxCreate: how many characters the text needs before the option shows." },
  { name: "children", type: "Snippet<[ComboboxCreateState]>", description: 'ComboboxCreate: without content it writes Create “text”. Its state carries query, highlighted, pending and error.' },
]

export const listRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
  { name: "children", type: "Snippet", description: "Content. ComboboxEmpty, ComboboxStatus, ComboboxSelectAll and ComboboxItemText receive their state; ComboboxList falls back to rendering the root's items data." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
]

export const snippetStateRows: PropRow[] = [
  { name: "ComboboxInput / ComboboxTrigger", type: "{ open, disabled, readOnly, required }", description: "Whether the list is open and what the field refuses." },
  { name: "ComboboxValue", type: "{ value, labels, label }", description: "value is one value, null, or a list with multiple; labels holds each label in selection order; label joins them." },
  { name: "ComboboxChip", type: "{ value, label, disabled }", description: "The chip's value, its text from itemToLabel or its item, and whether it can't be removed." },
  { name: "ComboboxChipsOverflow", type: "{ count, labels }", description: "How many chips don't fit, and their labels." },
  { name: "ComboboxItem", type: "{ highlighted, selected, disabled, maxReached }", description: "maxReached says the item is disabled because maxSelected is reached." },
  { name: "ComboboxContent / ComboboxList", type: "{ open, presentation, multiple, items, status }", description: "items holds the visible data items, for rendering a virtualized list yourself." },
  { name: "ComboboxItemText", type: "{ segments, matched }", description: "The text in pieces, each marked when it matched." },
  { name: "ComboboxSelectAll", type: "{ checked, indeterminate, highlighted, disabled }", description: "Whether every item it covers is selected, or only some." },
  { name: "ComboboxCreate", type: "{ query, highlighted, pending, error }", description: "The text it would create, whether onCreate is running, and why the last try failed." },
  { name: "ComboboxEmpty", type: "{ loading, empty, query }", description: "Whether results load, nothing matches, and the text filtering the list." },
  { name: "ComboboxStatus", type: "{ status, loading, count }", description: "Whether results load or failed, and how many items are visible." },
]
