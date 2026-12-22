import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const closeToneRows: PropRow[] = [
  { name: "solid", type: "default", description: "Filled accent — the primary action." },
  { name: "outline", type: "string", description: "Bordered — a secondary action." },
  { name: "ghost", type: "string", description: "Quiet — used for the icon-only close button." },
]

export const presentationRows: PropRow[] = [
  { name: "dialog", type: "string", description: "A centered window over the page." },
  { name: "sheet", type: "string", description: "Slides up from the bottom; swipe to dismiss." },
  { name: "auto", type: "default", description: "A sheet on small touch screens, a dialog otherwise." },
]

export const rootRows: PropRow[] = [
  { name: "open", type: "boolean", description: "Whether it's open. Bind with bind:open to control." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Starts open when uncontrolled." },
  { name: "modal", type: 'boolean | "trap-focus"', default: "true", description: "true makes the page inert and traps focus; trap-focus traps focus only; false leaves the page usable." },
  { name: "presentation", type: '"auto" | "dialog" | "sheet"', default: '"auto"', description: "How the dialog presents." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape and outside presses can close it." },
  { name: "closeOnOutsidePress", type: "boolean", default: "true", description: "Whether a press outside closes it." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when it wants to open/close. details.cancel() stops it." },
  { name: "controller", type: "DialogController", description: "Open/close from anywhere via createDialogController()." },
]

export const contentRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
  { name: "children", type: "Snippet", description: "Content. Title and description name the dialog for assistive technology." },
]

export const closeRows: PropRow[] = [
  { name: "tone", type: '"solid" | "outline" | "ghost"', default: '"solid"', description: "Visual style." },
  { name: "onclick", type: "(event, details) => unknown", description: "Return a Promise to stay pending until it settles." },
]
