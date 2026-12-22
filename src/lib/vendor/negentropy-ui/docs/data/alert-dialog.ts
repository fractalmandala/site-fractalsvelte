import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const triggerToneRows: PropRow[] = [
  { name: "solid", type: "default", description: "Filled accent — the ordinary way to open a question." },
  { name: "outline", type: "string", description: "Bordered — a quieter trigger." },
  { name: "ghost", type: "string", description: "No border or fill — for triggers inside a row or toolbar." },
  { name: "danger", type: "string", description: "Filled danger — the action behind the question is destructive." },
]

export const cancelToneRows: PropRow[] = [
  { name: "outline", type: "default", description: "Bordered — the safe answer, focused first." },
  { name: "solid", type: "string", description: "Filled accent — when keeping things is the primary action." },
  { name: "ghost", type: "string", description: "Quiet — for a tertiary answer." },
]

export const actionToneRows: PropRow[] = [
  { name: "solid", type: "default", description: "Filled accent — agreeing continues the action." },
  { name: "danger", type: "string", description: "Filled danger — agreeing deletes or destroys." },
  { name: "outline", type: "string", description: "Bordered — agreeing is the secondary choice." },
]

export const closeToneRows: PropRow[] = [
  { name: "solid", type: "default", description: "Filled accent." },
  { name: "outline", type: "string", description: "Bordered." },
  { name: "ghost", type: "string", description: "Quiet." },
  { name: "danger", type: "string", description: "Filled danger." },
]

export const rootRows: PropRow[] = [
  { name: "open", type: "boolean", description: "Whether it's open. Bind with bind:open to control it." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Starts open when uncontrolled." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape and the back gesture can close it. Close parts, triggers and the controller always can. An outside press never closes an alert dialog." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when it wants to open or close. details.reason says why, details.cancel() stops it, details.returnValue is the answering Close part's value." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs after the open or close animation finishes." },
  { name: "onDismissAttempt", type: "(details) => void", description: "Runs when a dismissal was refused — dismissible is false, or an action is still running." },
  { name: "onPayloadChange", type: "(payload, details) => void", description: "Runs before onOpenChange when another payload opens it. details.cancel() keeps the previous payload." },
  { name: "pendingAnnouncement", type: "string", description: "What screen readers hear once an action has run for a second. Set it in the page's language." },
  { name: "persistentElements", type: "(string | Element)[] | (() => Element[])", description: "Elements that stay usable while the page is inert." },
  { name: "controller", type: "AlertDialogController", description: "Open, close and inspect from anywhere. Create with createAlertDialogController() or createConfirm()." },
  { name: "container", type: "DocumentFragment | Element | null", description: "Renders the popup into this element instead of in place." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const triggerRows: PropRow[] = [
  { name: "tone", type: '"solid" | "outline" | "ghost" | "danger"', default: '"solid"', description: "Visual style." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops it from opening the dialog." },
  { name: "focusableWhenDisabled", type: "boolean", default: "false", description: "Keeps a disabled trigger in the tab order with aria-disabled, so a tooltip can say why." },
  { name: "payload", type: "unknown", description: "Data the content renders when this trigger opens it, like the row it belongs to." },
  { name: "shortcut", type: "string", description: 'A keyboard shortcut that presses it, like "mod+shift+h". Sets aria-keyshortcuts.' },
  { name: "controller", type: "AlertDialogController", description: "Connects a trigger outside the root to the same dialog." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
]

export const backdropRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes. Defaults to a fixed full-screen dim with a backdrop blur." },
  { name: "children", type: "Snippet<[state]>", description: "Optional content. The state carries open and the animation flags." },
  { name: "render", type: "Snippet<[{ props, state, children }]>", description: "Replaces the div with your own element." },
]

export const contentRows: PropRow[] = [
  { name: "initialFocus", type: "DialogInitialFocus", description: "Where focus goes on open. Defaults to the first Close part; a touch open focuses the content so no keyboard appears." },
  { name: "finalFocus", type: "PopupFocusTarget", description: "Where focus goes when it closes while focus is inside." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Keeps it in the page, hidden, while closed." },
  { name: "container", type: "DocumentFragment | Element | null", description: "Renders the popup into this element instead of in place." },
  { name: "children", type: "Snippet<[state]>", description: "The dialog body. state.payload carries the data from the trigger or controller." },
  { name: "class", type: "string", description: "Extra classes merged onto the centered panel." },
]

export const titleDescriptionRows: PropRow[] = [
  { name: "children", type: "Snippet", description: "Title renders an h2 and names the dialog; description renders a p and describes it." },
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
]

export const answerRows: PropRow[] = [
  { name: "tone", type: "string", description: "Visual style. Cancel defaults to outline, Action and Close to solid. See Variants." },
  { name: "value", type: "string", default: '"confirm" on Action', description: 'Reported as returnValue in onOpenChange and by the controller. createConfirm() resolves true for "confirm".' },
  { name: "action", type: "(event, details) => unknown", description: "Runs before it closes. A returned Promise keeps the dialog open: the part gets data-pending, aria-busy and aria-disabled. A rejection keeps it open and sets state.error." },
  { name: "children", type: "Snippet<[state]>", description: "Button content. state.pending and state.error describe the running action." },
  { name: "render", type: "Snippet<[{ props, state, children }]>", description: "Replaces the button with your own markup, spreading props onto it." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
]

export const shortcutRows: PropRow[] = [
  { name: "shortcut", type: "string", description: "The keys to show. Inside a trigger it defaults to the trigger's shortcut." },
  { name: "children", type: "Snippet<[state]>", description: "state.text is the shortcut formatted for this platform: ⌘K on Apple, Ctrl+K elsewhere." },
  { name: "class", type: "string", description: "Extra classes merged onto the span." },
]

export const confirmOptionsRows: PropRow[] = [
  { name: "title", type: "string", description: 'The question, like "Delete this project?".' },
  { name: "description", type: "string", description: "What agreeing does." },
  { name: "confirmLabel", type: "string", description: "The agreeing button's text." },
  { name: "cancelLabel", type: "string", description: "The other button's text." },
]
