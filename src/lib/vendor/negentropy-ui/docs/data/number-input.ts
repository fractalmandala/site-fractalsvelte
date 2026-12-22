import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "h-8", description: "Compact, for design-tool inspectors and tables." },
  { name: "md", type: "default", default: "h-9", description: "Default." },
  { name: "lg", type: "string", default: "h-11", description: "Prominent, for touch." },
]

export const stateAttrRows: PropRow[] = [
  { name: "data-disabled", type: "attribute", description: "On every part when disabled. On a step button it also means the value reached that button's bound." },
  { name: "data-at-bound", type: "attribute", description: "On a step button when the value is at the bound it steps toward." },
  { name: "data-readonly", type: "attribute", description: "Present when read-only." },
  { name: "data-required", type: "attribute", description: "Present when required." },
  { name: "data-scrubbing", type: "attribute", description: "On every part while a drag on the scrub area changes the value." },
  { name: "data-orientation", type: '"horizontal" | "vertical"', description: "On the scrub area: which way to drag." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "number | null", description: "The value, or null for an empty field. Bind it with bind:value." },
  { name: "defaultValue", type: "number | null", description: "The value it starts with when uncontrolled. A form reset returns here." },
  { name: "onValueChange", type: "(value: number | null, details: ChangeDetails<NumberInputValueChangeReason>) => void", description: "Runs as a typed number becomes valid and on every step. details.cancel() stops it." },
  { name: "onValueCommit", type: "(value: number | null, details: CommitDetails<NumberInputValueChangeReason>) => void", description: "Runs once when an interaction that changed the value ends: typing committed, a key or button released, or a scrub ended." },
  { name: "min", type: "number", description: "The lowest value. Typed values below it are raised to it when committed." },
  { name: "max", type: "number", description: "The highest value. Typed values above it are lowered to it when committed." },
  { name: "step", type: "number", default: "1", description: "How far one step moves. Committed values snap to steps from min, or from 0 without one." },
  { name: "largeStep", type: "number", default: "10 × step", description: "How far Page Up/Down and Shift with an arrow, button, wheel or scrub move." },
  { name: "smallStep", type: "number", default: "step / 10", description: "How far Alt/Option with an arrow, the wheel or a scrub moves. Values it reaches snap to it rather than to step." },
  { name: "format", type: "Intl.NumberFormatOptions", description: 'How the value shows, like { style: "currency", currency: "USD" }. Typing accepts the same format; percents are fractions.' },
  { name: "locale", type: "string", description: "The locale for formatting and parsing. Defaults to the page lang, then the browser language once interactive. Server markup uses English until then." },
  { name: "wheel", type: "boolean", default: "false", description: "Lets the mouse wheel step the value while the input has focus." },
  { name: "disabled", type: "boolean", default: "false", description: "Can't be focused or changed, and isn't submitted. A disabled fieldset applies too." },
  { name: "readOnly", type: "boolean", default: "false", description: "Stays focusable and submitted, but stops changes." },
  { name: "required", type: "boolean", default: "false", description: "Blocks form submission while empty, with the browser's own message." },
  { name: "name", type: "string", description: "The name it submits under. The number is submitted as is, like 1234.5, never formatted." },
  { name: "form", type: "string", description: "The id of a form to belong to when it isn't inside that form." },
  { name: "controller", type: "NumberInputController", description: "Steps it from anywhere. Create one with createNumberInputController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
  { name: "class", type: "string", description: "Extra classes merged onto the root (user wins)." },
]

export const groupRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Negentropy prop: height of the field box." },
  { name: "class", type: "string", description: "Extra classes merged onto the group (user wins)." },
  { name: "children", type: "Snippet<[NumberInputState]>", description: "The control, the step buttons and any scrub handle." },
  { name: "render", type: "Snippet<[{ props, state }]>", description: "Swaps the group's div for your own element." },
]

export const controlRows: PropRow[] = [
  { name: "id", type: "string", description: "Point a visible label at it with for." },
  { name: "aria-label", type: "string", description: "Accessible name when there is no visible label." },
  { name: "class", type: "string", description: "Extra classes merged onto the input (user wins)." },
  { name: "render", type: "Snippet<[{ props, state }]>", description: "Swaps the input for your own element." },
]

export const buttonRows: PropRow[] = [
  { name: "disabled", type: "boolean", default: "false", description: "Turns off this button alone. Pressing, clicking or holding it doesn't step; the other still does." },
  { name: "aria-label", type: "string", description: "Required accessible name, such as Increase quantity." },
  { name: "class", type: "string", description: "Extra classes merged onto the button (user wins)." },
  { name: "children", type: "Snippet<[NumberInputButtonState]>", description: "The button's content. Read state.atBound to swap the icon for a label." },
  { name: "render", type: "Snippet<[{ props, state }]>", description: "Swaps the button for your own element, to add a title or tooltip." },
]

export const scrubRows: PropRow[] = [
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Which way to drag. Right and up increase." },
  { name: "pixelsPerStep", type: "number", description: "How far the pointer moves for one step, in CSS pixels." },
  { name: "controller", type: "NumberInputController", description: "Connects a scrub area outside the number input, like a toolbar icon. Inside it, it connects on its own." },
  { name: "class", type: "string", description: "Extra classes merged onto the span (user wins)." },
]

export const scrubCursorRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the span (user wins). It renders in the body, positioned by an inline translate." },
  { name: "children", type: "Snippet<[NumberInputState]>", description: "The replacement cursor, usually an icon. Center it with negative margins." },
]

export const stateRows: PropRow[] = [
  { name: "value", type: "number | null", description: "The value, or null when empty." },
  { name: "disabled", type: "boolean", description: "Whether it's disabled, by itself or a fieldset." },
  { name: "readOnly", type: "boolean", description: "Whether it's read-only." },
  { name: "required", type: "boolean", description: "Whether a form won't submit while it's empty." },
  { name: "scrubbing", type: "boolean", description: "Whether a scrub is moving the value." },
]

export const buttonStateRows: PropRow[] = [
  { name: "atBound", type: "boolean", description: "Whether the value is at the bound this button steps toward, like the maximum for the increment." },
  { name: "disabled", type: "boolean", description: "Whether the button can't step: it or the field is disabled, the field is read-only, or the value is at its bound." },
]

export const reasonRows: PropRow[] = [
  { name: "input-change", type: "Event", description: "Typing, pasting or dropping changed the text." },
  { name: "input-commit", type: "KeyboardEvent | FocusEvent", description: "Enter or leaving the field committed what was typed." },
  { name: "step-key", type: "KeyboardEvent", description: "Arrow, Page Up, Page Down, Home or End stepped the value." },
  { name: "increment-press", type: "MouseEvent | PointerEvent", description: "The increment button was pressed or held." },
  { name: "decrement-press", type: "MouseEvent | PointerEvent", description: "The decrement button was pressed or held." },
  { name: "wheel", type: "WheelEvent", description: "The mouse wheel stepped a focused field." },
  { name: "scrub", type: "PointerEvent", description: "A drag on a scrub area." },
  { name: "reset", type: "none", description: "A form reset." },
  { name: "restore", type: "none", description: "The browser restored state, like after going back." },
  { name: "imperative", type: "none", description: "A controller call." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => number | null", description: "The value, or null when empty." },
  { name: "setValue(value, options?)", type: "(number | null, NumberInputChangeOptions?) => boolean", description: "Sets the value as a user would. Clamped and snapped to the step." },
  { name: "increment(options?)", type: "(NumberInputChangeOptions & { large?: boolean }) => boolean", description: "Steps up, by largeStep with { large: true }." },
  { name: "decrement(options?)", type: "(NumberInputChangeOptions & { large?: boolean }) => boolean", description: "Steps down, by largeStep with { large: true }." },
  { name: "focus()", type: "() => void", description: "Moves focus to the input." },
]

export const keyboardRows: PropRow[] = [
  { name: "ArrowUp / ArrowDown", type: "key", description: "Step by step (default 1). A step button does the same." },
  { name: "Shift + arrow / button", type: "key", description: "Step by largeStep (default ten steps)." },
  { name: "PageUp / PageDown", type: "key", description: "Step by largeStep." },
  { name: "Alt/Option + arrow", type: "key", description: "Step by smallStep (default a tenth of a step)." },
  { name: "Home / End", type: "key", description: "Go to the minimum or maximum, when set." },
  { name: "Enter", type: "key", description: "Commits and formats what was typed." },
]
