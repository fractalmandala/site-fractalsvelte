import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "h-8", description: "Compact, for dense forms." },
  { name: "md", type: "default", default: "h-9", description: "Default." },
  { name: "lg", type: "string", default: "h-11", description: "Prominent, for touch." },
]

export const stateAttributeRows: PropRow[] = [
  { name: "data-visible", type: "attribute", description: "Present while the password is shown, so the field is a text field. The wrapper also sets aria-pressed on the toggle." },
  { name: "data-filled", type: "attribute", description: "Present while the field holds any text." },
  { name: "data-capslock", type: "attribute", description: "Present while Caps Lock is on and the field has focus." },
  { name: "data-disabled", type: "attribute", description: "Present when disabled by its own prop, a Field or a fieldset." },
  { name: "data-readonly", type: "attribute", description: "Present when read-only." },
  { name: "data-required", type: "attribute", description: "Present when a password is required." },
]

export const autoCompleteRows: PropRow[] = [
  { name: "current-password", type: "default", description: "For signing in. The browser offers the saved password." },
  { name: "new-password", type: "string", description: "For signing up or changing a password. Managers offer to generate one." },
  { name: "off", type: "string", description: "For a recovery key or other secret that isn't a login password." },
]

export const rootNegentropyRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Height of the field box." },
  { name: "class", type: "string", description: "Extra classes merged onto the root (user wins)." },
]

export const rootSdkRows: PropRow[] = [
  { name: "value", type: "string", description: "The password. Bind it with bind:value." },
  { name: "defaultValue", type: "string", description: "The value it starts with. A form reset returns here." },
  { name: "onValueChange", type: "(value: string, details: ChangeDetails<InputValueChangeReason>) => void", description: "Runs on typing, a form reset or a controller write. details.cancel() keeps the value as it was." },
  { name: "visible", type: "boolean", description: "Whether the password is shown. Bind it with bind:visible." },
  { name: "defaultVisible", type: "boolean", default: "false", description: "Whether the password is shown at first, when uncontrolled." },
  { name: "onVisibleChange", type: "(visible: boolean, details: ChangeDetails<PasswordInputVisibleChangeReason>) => void", description: "Runs when the password wants to be shown or hidden. details.cancel() keeps it as it was; the field is still a password field while the browser reads a submitted form." },
  { name: "autoComplete", type: '"current-password" | "new-password" | "off" | (string & {})', default: '"current-password"', description: "What the browser and password managers fill in." },
  { name: "name", type: "string", description: "The name the password submits under. Inside a Field, the Field's name." },
  { name: "form", type: "string", description: "The id of the form the field belongs to when it isn't inside it." },
  { name: "required", type: "boolean", default: "false", description: "Whether a password is required to submit the form." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the field and the toggle. A Field or disabled fieldset applies too." },
  { name: "readOnly", type: "boolean", default: "false", description: "Makes the field read-only. The toggle still shows and hides it." },
  { name: "controller", type: "PasswordInputController", description: "Reads, writes, shows and hides it from anywhere. Create one with createPasswordInputController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const controlRows: PropRow[] = [
  { name: "id", type: "string", description: "Point a visible label at it with for." },
  { name: "aria-label", type: "string", description: "Accessible name when there is no visible label." },
  { name: "class", type: "string", description: "Extra classes merged onto the input (user wins)." },
  { name: "render", type: "Snippet<[{ props, state }]>", description: "Swaps the input for your own element." },
]

export const toggleRows: PropRow[] = [
  { name: "aria-label", type: "string", description: 'Name it by what it does, such as "Show password", and keep that name the same. aria-pressed conveys the state.' },
  { name: "class", type: "string", description: "Extra classes merged onto the button (user wins)." },
  { name: "children", type: "Snippet<[PasswordInputState]>", description: "The button's content. Read state.visible to swap the eye icon." },
  { name: "render", type: "Snippet<[{ props, state }]>", description: "Swaps the button for your own element." },
]

export const stateRows: PropRow[] = [
  { name: "visible", type: "boolean", description: "Whether the password is shown." },
  { name: "capsLock", type: "boolean", description: "Whether Caps Lock is on while the field has focus." },
  { name: "filled", type: "boolean", description: "Whether the field holds any text." },
  { name: "disabled", type: "boolean", description: "Whether the field is disabled, by itself, its Field or a fieldset." },
  { name: "readOnly", type: "boolean", description: "Whether the field is read-only." },
  { name: "required", type: "boolean", description: "Whether a form won't submit while the field is empty." },
]

export const valueChangeReasonRows: PropRow[] = [
  { name: "input-change", type: "Event", description: "Typing, pasting, dropping, autofill or a password manager's fill." },
  { name: "reset", type: "none", description: "A form reset." },
  { name: "imperative", type: "none", description: "A controller call." },
]

export const visibilityChangeReasonRows: PropRow[] = [
  { name: "toggle-press", type: "MouseEvent | KeyboardEvent", description: "The toggle was pressed." },
  { name: "form-submit", type: "SubmitEvent", description: "The form was submitted, which hides a shown password so the browser offers to save it." },
  { name: "reset", type: "none", description: "A form reset." },
  { name: "page-hide", type: "PageTransitionEvent", description: "The page was hidden, which hides a shown password before the browser keeps the page." },
  { name: "imperative", type: "none", description: "A controller call." },
]

export const keyboardRows: PropRow[] = [
  { name: "Tab", type: "key", description: "Moves from the input to the toggle." },
  { name: "Space / Enter on the toggle", type: "key", description: "Shows or hides the password and keeps focus on the toggle." },
  { name: "Enter in the input", type: "key", description: "Submits the form. It never presses the toggle." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => string", description: "The current value." },
  { name: "setValue(value, options?)", type: "(string, ChangeOptions?) => boolean", description: "Sets the value as if typed, so input fires. False when canceled or unchanged." },
  { name: "clear(options?)", type: "(ChangeOptions?) => boolean", description: "Empties the field. False when canceled or unchanged." },
  { name: "isVisible()", type: "() => boolean", description: "Whether the password is shown." },
  { name: "setVisible(visible, options?)", type: "(boolean, ChangeOptions?) => boolean", description: "Shows or hides the password. False when canceled." },
  { name: "toggleVisible(options?)", type: "(ChangeOptions?) => boolean", description: "Shows it if hidden, hides it if shown. False when canceled." },
  { name: "focus()", type: "() => void", description: "Moves focus to the field." },
]
