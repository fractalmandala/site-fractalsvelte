import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sideRows: PropRow[] = [
  { name: "bottom", type: "default", description: "Sits on the bottom edge. Toasts swipe down to dismiss." },
  { name: "top", type: "string", description: "Sits on the top edge. Toasts swipe up to dismiss, and the stack grows downward." },
]

export const alignRows: PropRow[] = [
  { name: "end", type: "default", description: "The trailing edge, following the writing direction. Swiping toward it dismisses too." },
  { name: "start", type: "string", description: "The leading edge, following the writing direction." },
  { name: "center", type: "string", description: "Centred on the edge. The wrapper drops the inline margin so the centring translate stays true." },
]

export const typeRows: PropRow[] = [
  { name: "default", type: "default", description: "A neutral message, announced politely." },
  { name: "success", type: "string", description: "Something worked. The wrapper tints the border with the success token." },
  { name: "error", type: "string", description: "Something failed. Announced assertively, and tinted with the danger token." },
  { name: "info", type: "string", description: "News the user may want. Tinted with the accent token." },
  { name: "warning", type: "string", description: "Something needs attention. Tinted with the warning token." },
  { name: "loading", type: "string", description: "Work in progress. Its duration is Infinity, so it stays until updated or dismissed." },
]

export const toasterRows: PropRow[] = [
  { name: "toast(message, options?)", type: "(Content | ToastOptions, ToastOptions?) => string", description: "Shows a toast on the shared queue and returns its id. Content is a string or a Svelte snippet." },
  { name: ".success / .error / .info / .warning / .loading", type: "(message, options?) => string", description: "Show a toast of that type. error is announced assertively; loading stays until updated or dismissed." },
  { name: ".promise(promise, messages, options?)", type: "(Promise | () => Promise, { loading, success?, error? }) => string", description: "Shows a loading toast, then success or error when it settles. success and error may be a function of the settled value. Without them the toast closes." },
  { name: ".update(id, options)", type: "(string, Content | ToastOptions) => boolean", description: "Updates a showing toast in place, announces it again and restarts its timer. Returns false once it has closed." },
  { name: ".dismiss(id?)", type: "(string?) => void", description: "Closes one toast by id, or every toast without one." },
  { name: ".toasts() / .subscribe(listener)", type: "() => readonly Toast[] / (listener) => () => void", description: "Read the queue newest first, or hear about every add, update and close." },
  { name: "createToaster(options?)", type: "({ duration?, overlays? }) => Toaster", description: "A second queue with its own toasts, for a second region. duration defaults to 5000ms. Pass it to that region as toaster." },
]

export const optionsRows: PropRow[] = [
  { name: "id", type: "string", description: "Reuses a toast: one with this id that is still showing is updated instead of added again." },
  { name: "title", type: "string | Snippet", description: "The main message." },
  { name: "description", type: "string | Snippet", description: "More detail, under the title." },
  { name: "type", type: "ToastType", default: '"default"', description: "What it is about, for data-type styling and for how it is announced." },
  { name: "duration", type: "number", default: "5000", description: "How long it shows in ms while nothing pauses it. Infinity keeps it until dismissed. loading defaults to Infinity." },
  { name: "priority", type: '"polite" | "assertive"', default: '"assertive" for errors', description: "How screen readers announce it." },
  { name: "action", type: "{ label, onAction?, href?, dismiss? }", description: "A button that does something, like Undo. href makes it a link. A returned Promise marks it pending, then dismisses on resolve; a rejection keeps the toast." },
  { name: "cancel", type: "{ label, onCancel? }", description: "A button that dismisses it, like Cancel." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether swiping, Escape and Close parts dismiss it. Timers and dismiss() still close it." },
  { name: "data", type: "unknown", description: "Anything else, for your own rendering, like an avatar." },
  { name: "onDismiss", type: "(details) => void", description: "Runs when it closes, with the reason. details.cancel() keeps it, like a swipe that snaps back." },
]

export const regionRows: PropRow[] = [
  { name: "toaster", type: "Toaster", default: "the shared toast", description: "The queue it shows. A second toaster gives a second region its own toasts." },
  { name: "side", type: '"top" | "bottom"', default: '"bottom"', description: "The viewport edge it sits on. Swiping toward it dismisses a toast." },
  { name: "align", type: '"start" | "center" | "end"', default: '"end"', description: "Where along that edge. start and end follow the writing direction." },
  { name: "maxVisible", type: "number", default: "3", description: "How many toasts show at once. Older ones wait, with their timers stopped, until there is room." },
  { name: "expanded", type: "boolean", default: "false", description: "Keep the stack always expanded. Otherwise it expands while the pointer or focus is in it." },
  { name: "shortcut", type: "string | null", default: '"F6"', description: "The key that moves focus into the region and back. null turns it off." },
  { name: "pendingAnnouncement", type: "string", default: '"Loading"', description: "What screen readers hear once an action or close button has been pending for a second. Set it in the page's language." },
  { name: "aria-label", type: "string", default: '"Notifications"', description: "Names the landmark while it has toasts." },
  { name: "container", type: "PopupContainer", description: "Where the region renders. Without top layer support, the body." },
  { name: "children", type: "Snippet<[ToastData, ToastItem]>", description: "Renders each toast. Without it, each toast renders its title, description, action and cancel button." },
]

export const toastRows: PropRow[] = [
  { name: "children", type: "Snippet<[ToastState]>", description: "The toast's content. state carries type, index, front, expanded and leaving." },
  { name: "class", type: "string", description: "Merged with the wrapper classes, which own the stack positioning, scale, swipe translate and enter/exit transitions." },
]

export const textRows: PropRow[] = [
  { name: "children", type: "Snippet", description: "Replaces the toast's own title or description. With neither children nor data, the part renders nothing." },
]

export const actionRows: PropRow[] = [
  { name: "onAction", type: "(event, details) => unknown", description: "Runs instead of the toast's own action.onAction. A returned Promise marks it pending. details.source says how it was pressed." },
  { name: "dismiss", type: "boolean", default: "the action's dismiss, else true", description: "Whether pressing it dismisses the toast." },
  { name: "children", type: "Snippet", description: "Replaces the action's label. Renders only when the toast has an action or this part has onAction." },
]

export const closeRows: PropRow[] = [
  { name: "action", type: "(event, details) => unknown", description: "Runs before the toast closes. A returned Promise keeps it open and the button pending until it settles." },
  { name: "aria-label", type: "string", description: "Names an icon-only close button, like Dismiss notification." },
]

export const stateRows: PropRow[] = [
  { name: "ToastRegionState", type: "{ side, align, expanded, toasts }", description: "toasts is newest first, including ones animating out." },
  { name: "ToastState", type: "{ type, index, front, expanded, leaving }", description: "index is 0 for the newest. A closing toast keeps front while it animates out." },
  { name: "ToastButtonState", type: "{ pending, error? }", description: "Whether a handler's Promise is running, and why it failed until pressed again." },
  { name: "ToastItem", type: "{ toast, index, leaving }", description: "The second snippet argument: the toast's data and its place in the stack." },
]
