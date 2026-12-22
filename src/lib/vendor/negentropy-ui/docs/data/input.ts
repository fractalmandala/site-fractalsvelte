import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "h-8", description: "Compact, for dense toolbars and tables." },
  { name: "md", type: "default", default: "h-9", description: "Default." },
  { name: "lg", type: "string", default: "h-11", description: "Prominent, for touch and hero forms." },
]

export const stateAttributeRows: PropRow[] = [
  { name: "data-filled", type: "attribute", description: "Present while the field holds any text." },
  { name: "data-disabled", type: "attribute", description: "Present when disabled by its own prop or a disabled fieldset." },
  { name: "data-readonly", type: "attribute", description: "Present when read-only." },
  { name: "data-required", type: "attribute", description: "Present when required." },
  { name: "data-invalid", type: "attribute", description: "Set by a Field once validation fails; the wrapper turns the border danger." },
]

export const inputNegentropyRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Height and padding." },
  { name: "class", type: "string", description: "Extra classes merged onto the element (user wins)." },
]

export const inputSdkRows: PropRow[] = [
  { name: "value", type: "string", description: "The text. Bind it with bind:value to control the field." },
  { name: "defaultValue", type: "string", description: "The text it starts with when uncontrolled. A form reset returns here." },
  { name: "onValueChange", type: "(value: string, details: ChangeDetails<InputValueChangeReason>) => void", description: "Runs on typing, a clear press, a form reset or a controller write. details.cancel() keeps the text and caret as they were." },
  { name: "controller", type: "InputController", description: "Reads and writes the field from anywhere. Create one with createInputController()." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the field. A disabled Field or fieldset applies too." },
  { name: "readOnly", type: "boolean", default: "false", description: "Makes the field read-only. A native readonly attribute does the same." },
  { name: "required", type: "boolean", default: "false", description: "Makes the field required for native form validation." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const inputGroupRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the group box (user wins)." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
  { name: "children", type: "Snippet<[InputGroupState]>", description: "The Input, plus text, icons and buttons around it. Pressing its text focuses the field." },
  { name: "render", type: "Snippet<[{ props, state }]>", description: "Swaps the group's div for your own element." },
]

export const inputClearRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the button (user wins)." },
  { name: "aria-label", type: "string", description: "Required accessible name, such as Clear search." },
  { name: "children", type: "Snippet<[InputGroupState]>", description: "The button's content, usually an icon." },
  { name: "render", type: "Snippet<[{ props, state }]>", description: "Swaps the button for your own element." },
]

export const inputStateRows: PropRow[] = [
  { name: "filled", type: "boolean", description: "Whether the field holds any text." },
  { name: "disabled", type: "boolean", description: "Whether the field is disabled." },
  { name: "readOnly", type: "boolean", description: "Whether the field is read-only." },
  { name: "required", type: "boolean", description: "Whether the field is required." },
]

export const groupStateRows: PropRow[] = [
  { name: "filled", type: "boolean", description: "Whether the field in the group holds any text." },
  { name: "disabled", type: "boolean", description: "Whether the field in the group is disabled, by itself or a fieldset." },
  { name: "readOnly", type: "boolean", description: "Whether the field in the group is read-only." },
]

export const changeReasonRows: PropRow[] = [
  { name: "input-change", type: "Event", description: "Typing, pasting or dropping changed the value." },
  { name: "clear-press", type: "MouseEvent | KeyboardEvent", description: "An InputClear was pressed." },
  { name: "reset", type: "none", description: "A form reset." },
  { name: "imperative", type: "none", description: "A controller call." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => string", description: "The current value." },
  { name: "setValue(value, options?)", type: "(string, ChangeOptions?) => boolean", description: "Sets the value as if typed, so input fires. False when canceled or unchanged." },
  { name: "clear(options?)", type: "(ChangeOptions?) => boolean", description: "Empties the field as if the text was deleted. False when canceled or unchanged." },
  { name: "focus()", type: "() => void", description: "Moves focus to the field." },
]
