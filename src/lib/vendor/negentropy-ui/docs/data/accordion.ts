import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const variantRows: PropRow[] = [
  { name: "bordered", type: "default", description: "Divided rows: a rule above the list and below each item." },
  { name: "cards", type: "string", description: "Each item is its own bordered, rounded surface with a gap between." },
]

export const expansionRows: PropRow[] = [
  { name: "single", type: "default", description: "Opening an item closes the others. The open one can close." },
  { name: "multiple", type: "boolean prop", description: "Items open and close independently; several can be open." },
  { name: "collapsible={false}", type: "boolean prop", description: "One item always stays open; its trigger reports aria-disabled." },
]

export const rootRows: PropRow[] = [
  { name: "variant", type: '"bordered" | "cards"', default: '"bordered"', description: "Negentropy visual style, shared with its items." },
  { name: "value", type: "string[]", description: "The open items' values. Bind with bind:value to control." },
  { name: "defaultValue", type: "string[]", description: "The items open at first, when uncontrolled." },
  { name: "multiple", type: "boolean", default: "false", description: "Whether several items can be open at once." },
  { name: "collapsible", type: "boolean", default: "true", description: "Whether the open item can close when only one may be open." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops every item from opening or closing. Triggers stay focusable." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Closed panels stay in the page, hidden." },
  { name: "hiddenUntilFound", type: "boolean", default: "false", description: 'Closed panels stay findable as hidden="until-found".' },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when items want to open or close. details.cancel() stops it." },
  { name: "controller", type: "AccordionController", description: "Open, close and focus items from anywhere via createAccordionController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "string", description: "Identifies the item. Defaults to a generated id." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops this item from opening or closing. Its trigger stays focusable." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs before the accordion's onValueChange. details.cancel() cancels the whole change." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs after the panel finishes opening or closing, including its animation." },
]

export const headerRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the heading." },
  { name: "render", type: "Snippet", description: "Swap the element, e.g. an h4 for a nested accordion." },
]

export const triggerRows: PropRow[] = [
  { name: "disabled", type: "boolean", default: "false", description: "Stops this trigger from opening or closing its item. It stays focusable." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
]

export const panelRows: PropRow[] = [
  { name: "keepMounted", type: "boolean", description: "Keeps this panel in the page, hidden, while closed. Overrides the accordion's." },
  { name: "hiddenUntilFound", type: "boolean", description: "Keeps this panel findable while closed. Overrides the accordion's." },
]

export const stateRows: PropRow[] = [
  { name: "value", type: "string[]", description: "Root only: the open items' values." },
  { name: "multiple", type: "boolean", description: "Root only: whether several items can be open." },
  { name: "open", type: "boolean", description: "Item, header, trigger and panel: whether this item is open." },
  { name: "disabled", type: "boolean", description: "Whether the item can't open or close." },
  { name: "index", type: "number", description: "The item's position from 0, or -1 until it is in the page." },
]
