import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "h-7", description: "Compact — dense toolbars and table headers." },
  { name: "md", type: "default", default: "h-8", description: "Default." },
  { name: "lg", type: "string", default: "h-9", description: "Prominent — a primary view switcher." },
]

export const orientationRows: PropRow[] = [
  { name: "horizontal", type: "default", description: "Items run in a row." },
  { name: "vertical", type: "string", description: "Items stack in a column; the indicator follows down it." },
]

export const indicatorVariableRows: PropRow[] = [
  { name: "--segmented-control-indicator-left", type: "length", description: "Distance from the control's left edge." },
  { name: "--segmented-control-indicator-top", type: "length", description: "Distance from the control's top edge." },
  { name: "--segmented-control-indicator-width", type: "length", description: "Width of the checked item." },
  { name: "--segmented-control-indicator-height", type: "length", description: "Height of the checked item." },
  { name: "--segmented-control-indicator-right / -bottom", type: "length", description: "Distances from the right and bottom edges, for right-to-left layouts." },
]

export const rootRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Negentropy prop: item height, padding and text size." },
  { name: "value", type: "string | null", description: "The checked item's value. Bind with bind:value to control; null checks nothing." },
  { name: "defaultValue", type: "string | null", description: "The item checked at first when uncontrolled. A form reset returns to it." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when a user or a form reset wants to change the value. details.cancel() stops it." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables every item: not focusable, not changeable, value not submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Keeps items focusable and the value submitted, but stops changes." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission until an item is checked, with the browser's own message." },
  { name: "name", type: "string", description: "The name the value submits under. Without one the control submits nothing." },
  { name: "form", type: "string", description: "The id of a form to belong to when the control isn't inside it." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap from the last item to the first." },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Which way the items run, for styling and screen readers." },
  { name: "controller", type: "SegmentedControlController", description: "Checks items from anywhere via createSegmentedControlController(). One per mounted control." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "string", description: "What the control's value becomes when this item is checked. Required." },
  { name: "disabled", type: "boolean", default: "false", description: "Skips the item like a disabled native radio: arrow keys pass it, and it can't be focused or checked." },
  { name: "class", type: "string", description: "Extra classes merged onto the button (user wins)." },
  { name: "children", type: "Snippet<[SegmentedControlItemState]>", description: "The label. Receives checked, disabled, readOnly and required." },
]

export const indicatorRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes. The wrapper positions it from the indicator CSS variables and transitions top, left, width and height." },
  { name: "children", type: "Snippet<[SegmentedControlIndicatorState]>", description: "Receives value and orientation. It has no box while nothing is checked." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => string | null", description: "The checked item's value." },
  { name: "setValue(value, details?)", type: "(value, details?) => boolean", description: "Checks an item as a user would. Returns false when canceled; disabled items and read-only controls ignore it." },
  { name: "focus()", type: "() => void", description: "Moves focus to the checked item, or the first one." },
]
