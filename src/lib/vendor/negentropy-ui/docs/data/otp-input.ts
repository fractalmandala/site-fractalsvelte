import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "size-8", description: "Compact slots, small text." },
  { name: "md", type: "default", default: "size-10", description: "Default slot box." },
  { name: "lg", type: "string", default: "size-12", description: "Large slots for touch." },
]

export const patternRows: PropRow[] = [
  { name: "digits", type: "default", description: "Numbers only; a numeric keyboard on touch screens." },
  { name: "letters", type: "string", description: "Letters only." },
  { name: "alphanumeric", type: "string", description: "Letters and digits." },
  { name: "RegExp", type: "RegExp", description: "Each character must match, like /[0-9A-F]/i. Set inputMode separately to choose the keyboard." },
]

export const stateAttributeRows: PropRow[] = [
  { name: "data-complete", type: "root, group", description: "Every slot is filled." },
  { name: "data-filled", type: "root, group, slot", description: "The code holds a character; on a slot, that slot holds one." },
  { name: "data-focused", type: "root, group", description: "The input has focus." },
  { name: "data-active", type: "slot", description: "Typing goes here: the selected character, or the empty slot after the last one. Only while focused." },
  { name: "data-fake-caret", type: "slot", description: "The active slot is empty. The wrapper draws a blinking caret; the input's own caret is hidden." },
  { name: "data-disabled", type: "every part", description: "Disabled by its own prop or a fieldset." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "string", description: "The code. Bind with bind:value to control." },
  { name: "defaultValue", type: "string", default: '""', description: "The code it starts with when uncontrolled. A form reset returns here." },
  { name: "maxLength", type: "number", default: "6", description: "How many characters the code has, one slot each." },
  { name: "pattern", type: "OTPInputPattern", default: '"digits"', description: "digits, letters, alphanumeric, or a RegExp each character must match. Anything else typed, pasted or dropped is ignored." },
  { name: "inputMode", type: '"numeric" | "text" | "decimal" | "tel" | "none"', description: "The keyboard touch screens show. Defaults to numeric for digits, text otherwise." },
  { name: "textAlign", type: '"start" | "center" | "end"', default: '"start"', description: "Where the invisible input keeps its text and caret, which decides where the browser puts its own popups." },
  { name: "autoComplete", type: "string", default: '"one-time-code"', description: "The input's autocomplete, so phones and password managers can offer a code." },
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Negentropy: slot box size, shared with every slot through the group." },
  { name: "disabled", type: "boolean", default: "false", description: "Can't be focused or changed, and isn't submitted." },
  { name: "readOnly", type: "boolean", default: "false", description: "Focusable and submitted, but the code can't change." },
  { name: "required", type: "boolean", default: "false", description: "Requires a code before the form submits. A partial code is too short either way." },
  { name: "name", type: "string", description: "The name it submits the code under. Falls back to the field's name." },
  { name: "form", type: "string", description: "The id of a form to belong to, when it isn't inside that form." },
  { name: "controller", type: "OTPInputController", description: "Read and write the code from anywhere via createOTPInputController()." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs on every change. details.reason says why; details.cancel() keeps the code as it was." },
  { name: "onValueCommit", type: "(value, details) => void", description: "Runs when a change fills every slot, with the whole code." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
  { name: "class", type: "string", description: "Extra classes merged onto the root (user wins)." },
]

export const groupRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the group. Lays out a run of slots." },
  { name: "children", type: "Snippet<[OTPInputState]>", description: "The slots, and separators between runs." },
  { name: "render", type: "Snippet", description: "Render your own element and spread props onto it." },
]

export const slotRows: PropRow[] = [
  { name: "index", type: "number", description: "Which character of the code the slot shows, from 0. Required." },
  { name: "children", type: "Snippet<[OTPInputSlotState]>", description: "Draw the contents yourself. Without it the slot shows state.char." },
  { name: "class", type: "string", description: "Extra classes merged onto the slot." },
]

export const separatorRows: PropRow[] = [
  { name: "children", type: "Snippet<[OTPInputState]>", description: "What to draw between groups, like a dash icon." },
  { name: "class", type: "string", description: "Extra classes merged onto the separator." },
]

export const stateRows: PropRow[] = [
  { name: "value", type: "string", description: "Root, groups and separators: the code." },
  { name: "slots", type: "OTPInputSlotData[]", description: "Root, groups and separators: one entry per slot." },
  { name: "focused", type: "boolean", description: "Whether the input has focus." },
  { name: "complete", type: "boolean", description: "Root, groups and separators: whether every slot is filled." },
  { name: "disabled", type: "boolean", description: "Disabled by itself or by a fieldset." },
  { name: "char", type: "string | null", description: "Slot only: the character, or null when empty." },
  { name: "active", type: "boolean", description: "Slot only: whether typing goes here." },
  { name: "hasFakeCaret", type: "boolean", description: "Slot only: active and empty, so it should draw a caret." },
  { name: "index", type: "number", description: "Slot only: which character it shows." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => string", description: "The code." },
  { name: "setValue(value, options?)", type: "(string, OTPInputChangeOptions?) => boolean", description: "Sets the code as typing would, dropping characters that don't fit. False when canceled or unchanged." },
  { name: "clear(options?)", type: "(OTPInputChangeOptions?) => boolean", description: "Empties the code. False when canceled or unchanged." },
  { name: "focus()", type: "() => void", description: "Moves focus to the input." },
  { name: "details.reason", type: "OTPInputValueChangeReason", description: "input-change, paste, undo, redo, reset, restore or imperative. Autofill and keyboard suggestions are input-change." },
]
