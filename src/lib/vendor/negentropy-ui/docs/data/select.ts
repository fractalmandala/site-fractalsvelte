import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", description: "32px tall, 13px text — dense forms and toolbars." },
  { name: "md", type: "default", description: "36px tall, 14px text — the standard field." },
  { name: "lg", type: "string", description: "44px tall, 16px text — touch targets and prominent forms." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "T | T[] | null", description: "The selected value, or values with multiple. Bind with bind:value to control. null selects nothing." },
  { name: "defaultValue", type: "T | T[] | null", description: "The value selected at first, when uncontrolled. A form reset returns to it." },
  { name: "multiple", type: "boolean", default: "false", description: "Whether several items can be selected. The value is then a list and the list stays open as items toggle." },
  { name: "placeholder", type: "string", description: "What the value shows while nothing is selected." },
  { name: "open", type: "boolean", description: "Whether the list is open. Bind with bind:open to control." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the list starts open, when uncontrolled." },
  { name: "query", type: "string", description: "The search field's text, which filters the list. Bind with bind:query. Closing the list empties it." },
  { name: "defaultQuery", type: "string", description: "The search text at first, when uncontrolled." },
  { name: "items", type: "ListData<T>", description: "The items as data. Renders the list for you and lets the trigger show labels and find items by typing before the list has opened." },
  { name: "emptyItems", type: "ListData<T>", description: "Items shown instead of items while the search is empty, like recent choices. Needs items and a SelectInput." },
  { name: "filter", type: "ListFilter<T>", default: '"contains"', description: 'How SelectInput narrows the list: "contains", "startsWith", a function of the item and text, or false for results a server already filtered.' },
  { name: "status", type: "AsyncOptionsStatus", default: '"idle"', description: "Whether results are loading or failed. Sets aria-busy on the list while loading." },
  { name: "itemToValue", type: "(value: T) => string", description: "The string an item's value submits as and is identified by, for object values." },
  { name: "itemToLabel", type: "(value: T) => string", description: "The text a value shows in the trigger, for values whose item isn't rendered, like async results." },
  { name: "isItemEqualToValue", type: "(itemValue: T, value: T) => boolean", description: "Whether an item's value is the selected value, for object values that aren't the same object." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap from the last item to the first." },
  { name: "modal", type: 'boolean | "pointer"', default: '"pointer"', description: '"pointer" shields the page from presses; true also locks scroll and makes it inert; false lets outside presses through.' },
  { name: "presentation", type: '"auto" | "popover" | "sheet"', default: '"popover"', description: "How the list presents. sheet slides up from the bottom and can be swiped away; auto does that on small touch screens." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the select like a native one: it can't be focused or changed, and the value isn't submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Keeps the select focusable and its value submitted, but stops changes." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission until a value is selected, with the browser's own message." },
  { name: "name", type: "string", description: "The name the value submits under. Without one, the select submits nothing." },
  { name: "form", type: "string", description: "The id of a form to belong to, when the select isn't inside that form." },
  { name: "autoComplete", type: "string", description: 'A hint for the browser\'s autofill, like "country".' },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape, an outside press, focus leaving, back and a sheet's swipe can close the list." },
  { name: "controller", type: "SelectController", description: "Opens, closes, reads and sets the select from anywhere. Create one with createSelectController()." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element instead of in place." },
  { name: "announcement", type: "(change: ListAnnouncement) => string | null", description: "What screen readers hear after typing pauses, when no SelectStatus is rendered. Return null for silence." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when a user, a form reset or a controller wants to change the value. details.reason says why; details.cancel() stops it." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when the list wants to open or close. details.cancel() stops it." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs once the list has finished opening or closing, after any animation." },
  { name: "onQueryChange", type: "(query, details) => void", description: "Runs when the search text wants to change: typing, or closing the list, which empties it." },
  { name: "onHighlight", type: "(value, { index, event }) => void", description: "Runs when the highlight moves, with the item's index among the visible items." },
  { name: "onLoadMore", type: "() => void", description: "Runs when the highlight or scrolling reaches the last item, so the next page can load." },
  { name: "onDismissAttempt", type: "({ reason, event }) => void", description: "Runs when dismissible refused a dismissal made on purpose: Escape, an outside press, back or a swipe." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason to the console, in development builds." },
]

export const triggerRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Negentropy wrapper prop: height, padding and text size." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops the trigger from opening the list. A native button can't be focused or pressed." },
  { name: "controller", type: "SelectController", description: "Connects a trigger outside the select to the select with this controller." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
  { name: "children", type: "Snippet<[SelectTriggerState]>", description: "Content. Receives open, disabled, readOnly, required and whether the value is empty." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
]

export const valueRows: PropRow[] = [
  { name: "placeholder", type: "string", description: "What shows while nothing is selected. Overrides the select's own text." },
  { name: "maxLabels", type: "number", description: 'With multiple, how many labels show before the rest are counted, as in "Apple, Banana and 2 more".' },
  { name: "getMoreLabel", type: "(count: number) => string", default: "(count) => `${count} more`", description: "The words for the labels past maxLabels." },
  { name: "children", type: "Snippet<[SelectValueState]>", description: "Renders the value yourself from value, label, labels and whether it is empty." },
]

export const contentRows: PropRow[] = [
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Which side of the trigger the list opens on. Flips when there isn't room." },
  { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "How the list lines up with the trigger along that side. start and end follow the reading direction." },
  { name: "sideOffset", type: "number", default: "4", description: "Gap between the trigger and the list, in pixels." },
  { name: "alignOffset", type: "number", default: "0", description: "Shift along the trigger, in pixels." },
  { name: "collisionPadding", type: "number", default: "0", description: "Space to keep from the viewport edges, in pixels." },
  { name: "arrowPadding", type: "number", description: "Space to keep between the arrow and the popup's corners, in pixels." },
  { name: "anchor", type: "string | Anchor | null", description: "Positions the popup against this instead of its trigger: an element, a selector, or a point like { x, y }." },
  { name: "alignItemWithTrigger", type: "boolean", default: "false", description: "Overlaps the trigger so the selected item sits on it, like a native select on macOS. Falls back below when there isn't room, and for touch." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Whether the list stays in the page, hidden, while closed." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element instead of in place." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "T", description: "Required. What the value becomes when the item is chosen. A string, or any value with itemToValue." },
  { name: "label", type: "string", description: "The text the trigger shows and typing finds, when the content isn't plain text. Not the accessible name: use aria-label for that." },
  { name: "disabled", type: "boolean", default: "false", description: "Keeps the item from being chosen. The keyboard and the pointer skip it." },
  { name: "index", type: "number", description: "The item's position among all items, for virtualized lists. Sets aria-posinset and aria-setsize." },
]

export const indicatorRows: PropRow[] = [
  { name: "keepMounted", type: "boolean", default: "false", description: "SelectItemIndicator and SelectClear: stay in the page while not selected, so both states can be styled or animated." },
  { name: "mirror", type: "boolean", default: "false", description: "SelectItemIcon: flips the icon horizontally in right-to-left text, for icons that point a way." },
]

export const partRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
  { name: "children", type: "Snippet", description: "Content. SelectEmpty, SelectStatus, SelectItemText and SelectSelectAll receive their state." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
  { name: "aria-label", type: "string", description: "SelectInput needs one: it is a combobox that controls the listbox in the list." },
]

export const snippetStateRows: PropRow[] = [
  { name: "SelectValue", type: "{ value, label, labels, … }", description: "label joins several labels and is empty for no selection; labels holds each one in selection order." },
  { name: "SelectItem", type: "{ highlighted, selected, disabled }", description: "Whether the item is active, chosen, or unchoosable." },
  { name: "SelectContent / SelectList", type: "{ open, presentation, multiple, items, status }", description: "items holds the data items that match the search, for rendering a virtualized list yourself." },
  { name: "SelectItemText", type: "{ segments, matched }", description: "The text in pieces, each marked when it matched." },
  { name: "SelectSelectAll", type: "{ checked, indeterminate, highlighted, disabled }", description: "Whether every item it covers is selected, or only some." },
  { name: "SelectEmpty", type: "{ loading, empty, query }", description: "Whether results load, nothing matches, and the text filtering the list." },
  { name: "SelectStatus", type: "{ status, loading, count }", description: "Whether results load or failed, and how many items are visible." },
]
