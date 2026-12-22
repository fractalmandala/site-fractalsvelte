import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "size-3.5", description: "Compact, for dense tables and toolbars." },
  { name: "md", type: "default", default: "size-4", description: "Default." },
  { name: "lg", type: "string", default: "size-5", description: "Prominent, for touch targets." },
]

export const stateAttrRows: PropRow[] = [
  { name: "data-checked", type: "attribute", description: "Present while checked. The wrapper fills it with the accent." },
  { name: "data-unchecked", type: "attribute", description: "Present while unchecked." },
  { name: "data-indeterminate", type: "attribute", description: "Present while mixed. Also fills with the accent." },
  { name: "data-disabled", type: "attribute", description: "Present when disabled by its own prop, its group or a fieldset." },
  { name: "data-readonly", type: "attribute", description: "Present when read-only." },
  { name: "data-required", type: "attribute", description: "Present when a form won't submit until it's checked." },
  { name: "data-starting-style", type: "attribute", description: "Indicator only: its first frame. The wrapper scales and fades from it." },
  { name: "data-ending-style", type: "attribute", description: "Indicator only: while it animates out, before it unmounts." },
]

export const negentropyRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Box and icon size." },
  { name: "class", type: "string", description: "Extra classes merged onto the button (user wins)." },
]

export const sdkRows: PropRow[] = [
  { name: "checked", type: "CheckedState", description: "true, false or 'indeterminate'. Bind with bind:checked to control." },
  { name: "defaultChecked", type: "CheckedState", default: "false", description: "Initial state when uncontrolled. A form reset returns to it." },
  { name: "onCheckedChange", type: "(checked, details) => void", description: "Runs when a user or a reset wants to change it. details.cancel() stops it." },
  { name: "disabled", type: "boolean", default: "false", description: "Can't be focused or changed, and isn't submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Stays focusable and submitted, but stops changes." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission until checked. Indeterminate doesn't count." },
  { name: "name", type: "string", description: "The name it submits under. Without one it submits nothing." },
  { name: "value", type: "string", default: '"on"', description: "What it submits while checked." },
  { name: "form", type: "string", description: "The id of a form to join from elsewhere on the page." },
  { name: "parent", type: "boolean", default: "false", description: "Makes it the group's select-all: checks every value, shows mixed for some." },
  { name: "controller", type: "CheckboxController", description: "Drive it from anywhere via createCheckboxController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
]

export const indicatorRows: PropRow[] = [
  { name: "keepMounted", type: "boolean", default: "false", description: "Stay in the page while unchecked, with data-unchecked, to style both states." },
  { name: "class", type: "string", description: "Extra classes merged onto the span." },
  { name: "children", type: "Snippet<[CheckboxIndicatorState]>", description: "The check. Receives state, so it can swap icons while indeterminate." },
]

export const groupRows: PropRow[] = [
  { name: "value", type: "string[]", description: "The checked values, in document order. Bind with bind:value to control." },
  { name: "defaultValue", type: "string[]", default: "[]", description: "Initial values when uncontrolled. A form reset returns to them." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when a checkbox or a reset wants to change the list. details.cancel() stops it." },
  { name: "allValues", type: "string[]", description: "Every value a parent checks. Pass it so the parent is right on the server." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables every checkbox in the group." },
  { name: "readOnly", type: "boolean", default: "false", description: "Every checkbox stays focusable and submitted, but presses don't change it." },
  { name: "required", type: "boolean", default: "false", description: "Blocks submission until at least one checkbox is checked." },
  { name: "name", type: "string", description: "The name every checked value submits under." },
  { name: "form", type: "string", description: "The id of a form to join from elsewhere on the page." },
  { name: "controller", type: "CheckboxGroupController", description: "Set values from anywhere via createCheckboxGroupController()." },
  { name: "class", type: "string", description: "Extra classes merged onto the group element." },
]

export const stateRows: PropRow[] = [
  { name: "checked", type: "boolean", description: "Whether it's checked. False while indeterminate." },
  { name: "indeterminate", type: "boolean", description: "Whether it's mixed. A press makes it checked." },
  { name: "disabled", type: "boolean", description: "Disabled by itself, its group or a fieldset." },
  { name: "readOnly", type: "boolean", description: "Focusable and submitted, but presses don't change it." },
  { name: "required", type: "boolean", description: "A form won't submit until it's checked." },
  { name: "value", type: "string[]", description: "CheckboxGroup only: the checked values." },
]
