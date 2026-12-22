import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const orientationRows: PropRow[] = [
  { name: "horizontal", type: "default", description: "A row. ArrowRight and ArrowLeft move between items." },
  { name: "vertical", type: "string", description: "A column. ArrowDown and ArrowUp move between items; separators run across it." },
]

export const buttonAppearanceRows: PropRow[] = [
  { name: "icon only", type: "default", description: "A single svg child makes the button square (w-8, no padding). Give it an aria-label." },
  { name: "labelled", type: "class", description: "Text, or an icon plus text, keeps h-8 with px-2.5 and gap-1.5." },
  { name: "pressed", type: "data-pressed", description: "The wrapper paints accent-soft with accent text. Set data-pressed and aria-pressed yourself, or let a Toggle inside own them." },
  { name: "disabled", type: "data-disabled", description: "Faint text and no pointer events. Still reachable with the arrow keys unless focusableWhenDisabled is false." },
]

export const composingRows: PropRow[] = [
  { name: "Toggle / ToggleGroup", type: "direct child", description: "Joins the toolbar's navigation on its own, with no extra tab stop." },
  { name: "Menu / Select trigger", type: "render on ToolbarButton", description: "Spread the snippet's props onto the trigger. ArrowDown opens it, and choosing returns focus to the trigger." },
  { name: "NumberInput / other field", type: "render on ToolbarInput", description: "Spread the snippet's props onto the field's control. Up and Down keep stepping the value." },
]

export const rootRows: PropRow[] = [
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Which arrow keys move between items: left and right, or up and down." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap from the last item to the first. With it off, arrows stop at the ends and Home still works." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops every item from being used. Items stay focusable with aria-disabled, so the toolbar keeps its tab stop." },
  { name: "controller", type: "ToolbarController", description: "Focuses the toolbar from anywhere via createToolbarController(). One per mounted toolbar." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
  { name: "aria-label", type: "string", description: "Names the toolbar for screen readers. Required in practice — the root has role='toolbar'." },
  { name: "class", type: "string", description: "Extra classes merged onto the root (user wins)." },
]

export const buttonRows: PropRow[] = [
  { name: "disabled", type: "boolean", default: "false", description: "Stops the item from being used. It stays focusable with aria-disabled, so arrow keys still reach it." },
  { name: "focusableWhenDisabled", type: "boolean", default: "true", description: "Whether a disabled item stays reachable. Turn it off to skip it, natively disabled." },
  { name: "class", type: "string", description: "Extra classes merged onto the button (user wins)." },
  { name: "children", type: "Snippet<[ToolbarButtonState]>", description: "The label. Receives disabled and orientation." },
  { name: "render", type: "Snippet<[{ props, state, children }]>", description: "Renders another component with the button's behavior. Spread props onto it — this is how menu and select triggers join." },
]

export const inputRows: PropRow[] = [
  { name: "disabled", type: "boolean", default: "false", description: "Stops the field from being used. It stays focusable with aria-disabled." },
  { name: "focusableWhenDisabled", type: "boolean", default: "true", description: "Whether a disabled field stays reachable with the arrow keys." },
  { name: "value / type / name", type: "native input attributes", description: "Any input attribute passes through. The wrapper is one-way: read the value from oninput, or render a bound field through the render snippet." },
  { name: "class", type: "string", description: "Extra classes merged onto the input (user wins). The default width is w-36." },
  { name: "render", type: "Snippet<[{ props, state, children }]>", description: "Renders another field's control with the toolbar's focus handling. Spread props onto it." },
]

export const groupRows: PropRow[] = [
  { name: "disabled", type: "boolean", default: "false", description: "Disables every item in the group. They stay focusable with aria-disabled, and enabling the group enables them again." },
  { name: "aria-label", type: "string", description: "Names the set of items. The group renders role='group'." },
  { name: "class", type: "string", description: "Extra classes merged onto the group (user wins)." },
]

export const linkRows: PropRow[] = [
  { name: "href", type: "string", description: "Where the link goes. Enter follows it; modified clicks are left to the browser." },
  { name: "class", type: "string", description: "Extra classes merged onto the anchor (user wins)." },
  { name: "children", type: "Snippet<[ToolbarLinkState]>", description: "The label. Receives disabled (from its group or the toolbar) and orientation." },
]

export const separatorRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the separator (user wins). It takes no props of its own." },
  { name: "children", type: "Snippet<[ToolbarSeparatorState]>", description: "Receives orientation — the way the line runs, across the toolbar." },
]

export const controllerRows: PropRow[] = [
  { name: "focus()", type: "() => void", description: "Moves focus to the item holding the toolbar's tab stop: the one focused last, or the first." },
]
