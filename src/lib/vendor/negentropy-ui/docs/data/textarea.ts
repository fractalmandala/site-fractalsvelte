import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "text-[13px]", description: "Compact, for dense forms." },
  { name: "md", type: "default", default: "text-sm", description: "Default." },
  { name: "lg", type: "string", default: "text-base", description: "Prominent, for long-form writing." },
]

export const resizeRows: PropRow[] = [
  { name: "vertical", type: "default", description: "Drag the corner to change the height. The default." },
  { name: "none", type: "string", description: "No drag handle. Use with autoResize." },
  { name: "both", type: "string", description: "Drag to change height and width." },
]

export const textareaNegentropyRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Text size and padding." },
  { name: "resize", type: '"vertical" | "none" | "both"', default: '"vertical"', description: "Which way the user can drag the corner." },
  { name: "class", type: "string", description: "Extra classes merged onto the element (user wins). Use min-h/max-h to bound autoResize." },
]

export const textareaSdkRows: PropRow[] = [
  { name: "value", type: "string", description: "The text. Bind it with bind:value to control the field." },
  { name: "defaultValue", type: "string", description: "The text it starts with when uncontrolled. A form reset returns here." },
  { name: "onValueChange", type: "(value: string, details: ChangeDetails<InputValueChangeReason>) => void", description: "Runs on typing, a form reset or a controller write. details.cancel() keeps the text as it was." },
  { name: "autoResize", type: "boolean", default: "false", description: "Grows and shrinks with the text. Bound it with CSS min-height and max-height; past the maximum it scrolls." },
  { name: "submitShortcut", type: '"enter" | "mod+enter"', description: 'Which keys submit. "enter" submits and Shift+Enter adds a line; "mod+enter" adds a line on Enter and submits on Cmd/Ctrl+Enter. Without it, Enter always adds a line.' },
  { name: "onSubmit", type: "(value: string, details: TextareaSubmitDetails) => void", description: "Runs on the submit shortcut unless an input method is composing. Without it, the shortcut submits the enclosing form." },
  { name: "controller", type: "InputController", description: "Reads and writes the field from anywhere. Create one with createInputController()." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the field. A disabled Field or fieldset applies too." },
  { name: "readOnly", type: "boolean", default: "false", description: "Makes the field read-only. A native readonly attribute does the same." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission while empty, with the browser's own message." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const stateRows: PropRow[] = [
  { name: "filled", type: "boolean", description: "Whether the field holds any text." },
  { name: "disabled", type: "boolean", description: "Whether the field is disabled." },
  { name: "readOnly", type: "boolean", description: "Whether the field is read-only." },
  { name: "required", type: "boolean", description: "Whether the field is required." },
]

export const submitDetailsRows: PropRow[] = [
  { name: "event", type: "Event | undefined", description: "The key press that submitted." },
]

export const changeReasonRows: PropRow[] = [
  { name: "input-change", type: "Event", description: "Typing, pasting or dropping changed the value." },
  { name: "reset", type: "none", description: "A form reset." },
  { name: "imperative", type: "none", description: "A controller call." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => string", description: "The current value." },
  { name: "setValue(value, options?)", type: "(string, ChangeOptions?) => boolean", description: "Sets the value as if typed, so input fires. False when canceled or unchanged." },
  { name: "clear(options?)", type: "(ChangeOptions?) => boolean", description: "Empties the field. False when canceled or unchanged." },
  { name: "focus()", type: "() => void", description: "Moves focus to the field." },
]
