import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const orientationRows: PropRow[] = [
  { name: "vertical", type: "default", description: "A bordered, scrollable column up to 18rem tall. Up and Down move between options." },
  { name: "horizontal", type: "string", description: "An unbordered row of pills that scrolls sideways. Left and Right move between options, swapped in right-to-left text." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "T | T[] | null", description: "The selected value, or values with multiple. Bind with bind:value to control. null selects nothing." },
  { name: "defaultValue", type: "T | T[] | null", description: "The value selected at first, when uncontrolled. A form reset returns to it." },
  { name: "multiple", type: "boolean", default: "false", description: "Whether several options can be selected. The value is then a list, Shift selects ranges and Ctrl or ⌘ with A selects every option." },
  { name: "activation", type: '"automatic" | "manual"', default: '"automatic" for single, "manual" for multiple', description: "Whether selection follows focus. automatic: arrows, Home, End and typing select as they move, and with multiple a press replaces while Ctrl or ⌘ adds. manual: keys only move focus, and Space, Enter or a press chooses." },
  { name: "deselectable", type: "boolean", default: "false", description: "Whether pressing the selected option of a single list unselects it, so nothing is selected." },
  { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Which arrow keys move between options, and how the wrapper lays them out." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap from the last option to the first. Shift with an arrow never wraps." },
  { name: "keepInView", type: "boolean", default: "true", description: "Whether the list scrolls the option keys move to into view, and the selected option when it first shows. Turn it off when something else scrolls the list." },
  { name: "items", type: "ListData<T>", description: "The options as data. Renders them for you, and lets typing find options a virtualized list hasn't rendered." },
  { name: "itemToValue", type: "(value: T) => string", description: "The string an option's value submits as and is identified by, for object values. Strings pass through; objects use their value or id." },
  { name: "isItemEqualToValue", type: "(itemValue: T, value: T) => boolean", description: "Whether an option's value is the selected value, for object values that aren't the same object." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the list like a native control: its options can't be focused or chosen, and the value isn't submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Keeps the list focusable and its value submitted, but stops changes." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission until a value is selected, with the browser's own message." },
  { name: "name", type: "string", description: "The name the value submits under. Without one, the list submits nothing." },
  { name: "form", type: "string", description: "The id of a form to belong to, when the list isn't inside that form." },
  { name: "controller", type: "ListboxController<T, Multiple>", description: "Reads and sets the list from anywhere. Create one with createListboxController<T, Multiple>()." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when a user, a form reset or a controller wants to change the value. details.reason says why; details.cancel() stops it, and a bound value only updates when it wasn't canceled." },
  { name: "onHighlight", type: "(value: T | null, details: ListHighlightDetails) => void", description: "Runs when focus moves to another option, with its index among the options, so a virtualized list can scroll to it." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason to the console, in development builds." },
  { name: "class", type: "string", description: "Extra classes merged onto the list, for height, width or a different surface." },
  { name: "children", type: "Snippet<[ListboxState]>", description: "The options, groups and separators. Receives the list's state." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "T", description: "Required. What the value becomes when the option is chosen. A string, or any value with itemToValue." },
  { name: "label", type: "string", description: "The text typing finds, when the content isn't plain text. Not the accessible name: use aria-label for that." },
  { name: "disabled", type: "boolean", default: "false", description: "Keeps the option from being chosen. Arrows, typing and ranges skip it, but it can still be focused." },
  { name: "index", type: "number", description: "The option's position among all options, for virtualized lists that render only some. Sets aria-posinset and aria-setsize." },
  { name: "class", type: "string", description: "Extra classes merged onto the option." },
  { name: "children", type: "Snippet<[ListboxItemState]>", description: "Content. Receives highlighted, selected and disabled." },
  { name: "render", type: "Snippet", description: "Renders your own element, such as a link, with the props to spread on it." },
]

export const indicatorRows: PropRow[] = [
  { name: "keepMounted", type: "boolean", default: "false", description: "Stays in the page while its option isn't selected, so both states can be styled or animated." },
  { name: "class", type: "string", description: "Extra classes merged onto the indicator, which sits at the row's end." },
  { name: "children", type: "Snippet<[ListboxItemIndicatorState]>", description: "Content, usually a check icon. Receives selected." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
]

export const iconRows: PropRow[] = [
  { name: "mirror", type: "boolean", default: "false", description: "Flips the icon horizontally in right-to-left text, for icons that point a way, like arrows and chevrons." },
  { name: "class", type: "string", description: "Extra classes merged onto the icon holder." },
  { name: "children", type: "Snippet<[ListboxItemIconState]>", description: "The icon. Receives mirror." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
]

export const groupRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
  { name: "children", type: "Snippet", description: "Content. A group holds a label and options; a separator holds nothing." },
  { name: "render", type: "Snippet", description: "Renders your own element with the props to spread on it." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => ListboxValue<T, Multiple>", description: "The selected value: one value or null, or a list with multiple." },
  { name: "setValue(value, options?)", type: "(value, options?: ListboxChangeOptions) => boolean", description: "Selects a value as a user would. A disabled or read-only list ignores it. Returns false when canceled or unchanged." },
  { name: "clear(options?)", type: "(options?: ListboxChangeOptions) => boolean", description: "Selects nothing: null, or an empty list with multiple." },
  { name: "selectAll(options?)", type: "(options?: ListboxChangeOptions) => boolean", description: "Selects every enabled option, with multiple." },
  { name: "focus()", type: "() => void", description: "Moves focus into the list, onto the option that holds its tab stop." },
]

export const reasonRows: PropRow[] = [
  { name: "item-press", type: "MouseEvent | KeyboardEvent", description: "A press, Space or Enter chose an option." },
  { name: "list-navigation", type: "KeyboardEvent", description: "Arrows, Home or End moved the selection, typing picked an option, a Shift range extended it, or Ctrl or ⌘ with A selected every option." },
  { name: "reset", type: "none", description: "A form reset returned to defaultValue." },
  { name: "restore", type: "none", description: "The browser restored state, like after going back." },
  { name: "imperative", type: "none", description: "A controller call set the value." },
]

export const snippetStateRows: PropRow[] = [
  { name: "Listbox", type: "{ multiple, orientation, disabled, readOnly, required, items }", description: "items holds the data options, for rendering a virtualized list yourself. Empty without items." },
  { name: "ListboxItem", type: "{ highlighted, selected, disabled }", description: "Whether the option has focus, is chosen, or can't be chosen. Focus and selection differ when activation is manual." },
  { name: "ListboxItemIndicator", type: "{ selected }", description: "Whether its option is selected. While false the indicator isn't shown unless keepMounted is set." },
  { name: "ListboxItemIcon", type: "{ mirror }", description: "Whether the icon flips in right-to-left text." },
]
