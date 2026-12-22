import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "size-3.5", description: "Compact, for dense lists." },
  { name: "md", type: "default", default: "size-4", description: "Default." },
  { name: "lg", type: "string", default: "size-5", description: "Prominent, for touch targets and cards." },
]

export const stateAttrRows: PropRow[] = [
  { name: "data-checked", type: "attribute", description: "On the checked radio and its indicator. The wrapper rings it with the accent." },
  { name: "data-unchecked", type: "attribute", description: "On radios that aren't checked." },
  { name: "data-disabled", type: "attribute", description: "On the group, a radio or its indicator when disabled by a prop, the group or a fieldset." },
  { name: "data-readonly", type: "attribute", description: "Present when the group is read-only." },
  { name: "data-required", type: "attribute", description: "Present when a form won't submit until a radio is checked." },
  { name: "data-starting-style", type: "attribute", description: "Indicator only: its first frame. The wrapper scales and fades from it." },
  { name: "data-ending-style", type: "attribute", description: "Indicator only: while it animates out, before it unmounts." },
]

export const groupRows: PropRow[] = [
  { name: "value", type: "string | null", description: "The checked radio's value. Bind with bind:value to control. null checks nothing." },
  { name: "defaultValue", type: "string | null", description: "Initial value when uncontrolled. A form reset returns to it." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when a radio or a reset wants to change the value. details.cancel() stops it." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables every radio: they can't be focused or changed, and nothing submits." },
  { name: "readOnly", type: "boolean", default: "false", description: "Radios stay focusable and the value submits, but nothing changes it." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission until a radio is checked." },
  { name: "name", type: "string", description: "The name the value submits under. Without one the group submits nothing." },
  { name: "form", type: "string", description: "The id of a form to join from elsewhere on the page." },
  { name: "loop", type: "boolean", default: "true", description: "Arrow keys wrap from the last radio to the first." },
  { name: "controller", type: "RadioGroupController", description: "Check radios from anywhere via createRadioGroupController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
  { name: "class", type: "string", description: "Extra classes merged onto the group element (user wins)." },
]

export const negentropyRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Circle and dot size." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
]

export const radioSdkRows: PropRow[] = [
  { name: "value", type: "string", description: "What the group's value becomes when this radio is checked. Required." },
  { name: "disabled", type: "boolean", default: "false", description: "Arrow keys pass it, and it can't be focused or checked." },
]

export const indicatorRows: PropRow[] = [
  { name: "keepMounted", type: "boolean", default: "false", description: "Stay in the page while unchecked, with data-unchecked, to preview the dot on hover." },
  { name: "class", type: "string", description: "Extra classes merged onto the span." },
]

export const stateRows: PropRow[] = [
  { name: "value", type: "string | null", description: "RadioGroup only: the checked value." },
  { name: "checked", type: "boolean", description: "Radio and indicator: whether this radio is checked." },
  { name: "disabled", type: "boolean", description: "Disabled by itself, its group or a fieldset." },
  { name: "readOnly", type: "boolean", description: "The group is read-only." },
  { name: "required", type: "boolean", description: "A form won't submit until a radio is checked." },
]
