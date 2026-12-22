import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "h-4 w-7", description: "Compact, for dense settings lists." },
  { name: "md", type: "default", default: "h-5 w-9", description: "Default." },
  { name: "lg", type: "string", default: "h-6 w-11", description: "Prominent; leaves room for an icon in the thumb." },
]

export const stateAttrRows: PropRow[] = [
  { name: "data-checked", type: "attribute", description: "Present while on. The track fills with the accent and the thumb slides." },
  { name: "data-unchecked", type: "attribute", description: "Present while off." },
  { name: "data-disabled", type: "attribute", description: "Present when disabled by its own prop or a fieldset." },
  { name: "data-readonly", type: "attribute", description: "Present when read-only." },
  { name: "data-required", type: "attribute", description: "Present when a form won't submit until it's on." },
  { name: "data-invalid", type: "attribute", description: "Switch only: present while a Field around it shows as invalid. The thumb doesn't get it." },
  { name: "data-size", type: "attribute", description: "Negentropy adds the chosen size so the thumb can match it." },
]

export const negentropyRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Track size; the thumb follows it." },
  { name: "class", type: "string", description: "Extra classes merged onto the button (user wins)." },
]

export const sdkRows: PropRow[] = [
  { name: "checked", type: "boolean", description: "Whether it's on. Bind with bind:checked to control." },
  { name: "defaultChecked", type: "boolean", default: "false", description: "Initial state when uncontrolled. A form reset returns to it." },
  { name: "onCheckedChange", type: "(checked, details) => void", description: "Runs when a user or a reset wants to change it. details.cancel() stops it." },
  { name: "disabled", type: "boolean", default: "false", description: "Can't be focused or changed, and isn't submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Stays focusable and submitted, but stops changes." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission until it's on." },
  { name: "name", type: "string", description: "The name it submits under. Without one it submits nothing." },
  { name: "value", type: "string", default: '"on"', description: "What it submits while on." },
  { name: "form", type: "string", description: "The id of a form to join from elsewhere on the page." },
  { name: "controller", type: "SwitchController", description: "Drive it from anywhere via createSwitchController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
]

export const thumbRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the span." },
  { name: "children", type: "Snippet<[SwitchThumbState]>", description: "Optional content, like a spinner or an icon. Receives the switch's state." },
  { name: "render", type: "Snippet", description: "Swap the element. Keep the part's props on it so its state stays connected." },
]

export const stateRows: PropRow[] = [
  { name: "checked", type: "boolean", description: "Whether it's on." },
  { name: "disabled", type: "boolean", description: "Disabled by itself or a fieldset." },
  { name: "readOnly", type: "boolean", description: "Focusable and submitted, but presses don't change it." },
  { name: "required", type: "boolean", description: "A form won't submit until it's on." },
]
