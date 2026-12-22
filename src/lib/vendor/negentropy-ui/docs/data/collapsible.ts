import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const variantRows: PropRow[] = [
  { name: "plain", type: "default", description: "A bare disclosure: the trigger sizes to its content." },
  { name: "card", type: "string", description: "A bordered, rounded surface with padding; the trigger stretches to its width." },
]

export const mountingRows: PropRow[] = [
  { name: "default", type: "unmounts", description: "A closed panel leaves the page, so Tab skips its contents." },
  { name: "keepMounted", type: "boolean prop", description: "The closed panel stays in the page, hidden, preserving field state." },
  { name: "hiddenUntilFound", type: "boolean prop", description: 'The closed panel stays as hidden="until-found", so browser Find and deep links can open it.' },
]

export const rootRows: PropRow[] = [
  { name: "variant", type: '"plain" | "card"', default: '"plain"', description: "Negentropy visual style." },
  { name: "open", type: "boolean", description: "Whether the panel is open. Bind with bind:open to control." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the panel is open at first, when uncontrolled." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops the trigger from opening or closing. The trigger stays focusable." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when the panel wants to open or close. details.cancel() stops it." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs once the panel finishes opening or closing, after any animation." },
  { name: "controller", type: "CollapsibleController", description: "Open, close, toggle and focus from anywhere via createCollapsibleController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
]

export const triggerRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
  { name: "render", type: "Snippet", description: "Swap the element, e.g. a button inside an h3." },
  { name: "children", type: "Snippet<[state]>", description: "Content. Receives open and disabled." },
]

export const panelRows: PropRow[] = [
  { name: "keepMounted", type: "boolean", default: "false", description: "Keeps the panel in the page, hidden, while closed." },
  { name: "hiddenUntilFound", type: "boolean", default: "false", description: 'Keeps the closed panel findable as hidden="until-found".' },
  { name: "class", type: "string", description: "Extra classes merged onto the panel." },
]

export const stateRows: PropRow[] = [
  { name: "open", type: "boolean", description: "Whether the panel is open. All three parts receive it." },
  { name: "disabled", type: "boolean", description: "Whether the trigger ignores presses. The open option and controller can still change it." },
]

export const controllerRows: PropRow[] = [
  { name: "isOpen()", type: "() => boolean", description: "Whether the panel is open." },
  { name: "setOpen(open)", type: "(open, options?) => boolean", description: "Opens or closes. False when canceled or unchanged." },
  { name: "open() / close() / toggle()", type: "(options?) => boolean", description: "Write the state from anywhere." },
  { name: "focus()", type: "() => void", description: "Moves focus to the trigger." },
]
