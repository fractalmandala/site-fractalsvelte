import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const toneRows: PropRow[] = [
  { name: "solid", type: "string", default: "bg-elevated", description: "Filled neutral; pressed becomes the solid accent." },
  { name: "outline", type: "default", default: "border-line-strong", description: "Bordered; pressed tints the fill and border with the accent." },
  { name: "ghost", type: "string", default: "text-muted", description: "No fill or border; pressed tints the fill and text. Best inside a group." },
]

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "h-8 px-3", description: "Compact, for dense toolbars." },
  { name: "md", type: "default", default: "h-9 px-4", description: "Default." },
  { name: "lg", type: "string", default: "h-11 px-6", description: "Prominent, for touch targets." },
  { name: "icon", type: "string", default: "h-9 w-9", description: "Square, for an icon-only toggle. Needs an aria-label." },
]

export const groupVariantRows: PropRow[] = [
  { name: "pills", type: "default", default: "rounded-lg bg-elevated p-1", description: "A tinted tray around the toggles." },
  { name: "plain", type: "string", default: "—", description: "No tray; the toggles carry their own treatment." },
]

export const stateAttrRows: PropRow[] = [
  { name: "data-pressed", type: "attribute", description: "On the toggle while pressed. Every tone styles from it." },
  { name: "data-disabled", type: "attribute", description: "On a toggle disabled by its own prop or its group, and on a disabled group." },
  { name: "data-orientation", type: "attribute", description: "horizontal or vertical, on the group and on each of its toggles. The wrapper stacks a vertical group." },
  { name: "data-has-icon", type: "attribute", description: "On a toggle that holds a ToggleIcon." },
  { name: "data-has-icons", type: "attribute", description: "On a group while any toggle inside holds an icon, so toggles without one can line up." },
  { name: "data-mirror", type: "attribute", description: "ToggleIcon only, with mirror. The wrapper flips it horizontally in RTL." },
  { name: "data-slot", type: "attribute", description: "toggle, toggle-icon or toggle-group, for targeting a part from CSS." },
]

export const toggleNegentropyRows: PropRow[] = [
  { name: "tone", type: '"solid" | "outline" | "ghost"', default: '"outline"', description: "Fill, border and pressed treatment." },
  { name: "size", type: '"sm" | "md" | "lg" | "icon"', default: '"md"', description: "Height, padding and icon size. icon is square." },
  { name: "class", type: "string", description: "Extra classes merged onto the button (user wins)." },
]

export const toggleSdkRows: PropRow[] = [
  { name: "pressed", type: "boolean", description: "Whether it's pressed. Bind with bind:pressed to control. Inside a group the group's value decides." },
  { name: "defaultPressed", type: "boolean", default: "false", description: "Whether it starts pressed, when uncontrolled." },
  { name: "onPressedChange", type: "(pressed, details) => void", description: "Runs when a press wants to change the state. details.reason is 'press' or 'imperative'; details.cancel() stops it. In a group it runs first and can cancel the group's change." },
  { name: "value", type: "string", description: "Identifies the toggle inside a group. Defaults to a generated id." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops presses. Alone the button is natively disabled; in a group it stays focusable with aria-disabled." },
  { name: "focusableWhenDisabled", type: "boolean", default: "false", description: "Keeps a disabled toggle in the tab order with aria-disabled instead of the native attribute." },
  { name: "controller", type: "ToggleController", description: "Press it from anywhere via createToggleController(). One controller per mounted toggle." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
]

export const iconRows: PropRow[] = [
  { name: "mirror", type: "boolean", default: "false", description: "Flip the icon horizontally in right-to-left text, for icons that point a way. Icons that picture a thing stay as they are." },
  { name: "class", type: "string", description: "Extra classes merged onto the span." },
]

export const groupNegentropyRows: PropRow[] = [
  { name: "variant", type: '"pills" | "plain"', default: '"pills"', description: "Whether the group draws a tinted tray around its toggles." },
  { name: "class", type: "string", description: "Extra classes merged onto the group element (user wins)." },
]

export const groupSdkRows: PropRow[] = [
  { name: "value", type: "string[]", description: "The pressed toggles' values, in document order. Bind with bind:value to control." },
  { name: "defaultValue", type: "string[]", default: "[]", description: "The toggles pressed at first, when uncontrolled." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when a toggle wants to be pressed or unpressed. details.reason is 'item-press' or 'imperative'; details.cancel() stops it. Never runs on mount." },
  { name: "multiple", type: "boolean", default: "false", description: "Let several toggles stay pressed. Otherwise pressing one unpresses the others." },
  { name: "deselectable", type: "boolean", default: "true", description: "Whether the pressed toggle can be unpressed when only one may be pressed. false keeps one pressed; pair it with defaultValue. Ignored with multiple." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops every toggle from being pressed. They stay focusable with aria-disabled, so the group keeps its tab stop." },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Which arrow keys move between toggles." },
  { name: "loop", type: "boolean", default: "true", description: "Arrow keys wrap from the last toggle to the first." },
  { name: "controller", type: "ToggleGroupController", description: "Change the value from anywhere via createToggleGroupController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
]

export const stateRows: PropRow[] = [
  { name: "pressed", type: "boolean", description: "Toggle: whether it's pressed. Inside a group it follows the group's value." },
  { name: "disabled", type: "boolean", description: "Toggle and group: disabled by itself, its group or a fieldset around it." },
  { name: "value", type: "string[]", description: "ToggleGroup only: the pressed toggles' values." },
  { name: "multiple", type: "boolean", description: "ToggleGroup only: whether several toggles can be pressed at once." },
  { name: "orientation", type: '"horizontal" | "vertical"', description: "ToggleGroup only: the orientation option, or horizontal when unset." },
  { name: "mirror", type: "boolean", description: "ToggleIcon only: whether it flips in right-to-left text." },
]

export const controllerRows: PropRow[] = [
  { name: "isPressed()", type: "() => boolean", description: "Toggle: whether it's pressed. Group: isPressed(value) asks about one toggle." },
  { name: "setPressed(pressed, options?)", type: "(boolean, options?) => boolean", description: "Toggle: press or unpress as a user would. Returns false when canceled; a disabled toggle ignores it." },
  { name: "toggle(options?)", type: "(options?) => boolean", description: "Toggle: flip the state. Group: toggle(value, options?) flips one toggle." },
  { name: "getValue() / setValue(value, options?)", type: "() => string[] / (string[], options?) => boolean", description: "Group: read the pressed values, or set them. Only the first counts unless multiple. setValue([]) clears." },
  { name: "focus(value?)", type: "(value?) => void", description: "Move focus to the toggle, or to a given one. Group without a value focuses the toggle holding its tab stop." },
]
