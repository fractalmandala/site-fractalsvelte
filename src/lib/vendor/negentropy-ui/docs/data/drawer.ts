import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sideRows: PropRow[] = [
  { name: "bottom", type: "default", description: "Slides up from the bottom; content-sized up to 85dvh, rounded top corners." },
  { name: "top", type: "string", description: "Slides down from the top; rounded bottom corners." },
  { name: "left", type: "string", description: "Full height, 20rem wide up to 85vw, rounded right corners." },
  { name: "right", type: "string", description: "Full height, 20rem wide up to 85vw, rounded left corners." },
  { name: "start / end", type: "string", description: "Left or right, resolved for the writing direction." },
]

export const snapPointRows: PropRow[] = [
  { name: '"content"', type: "default", description: "The sheet's own size." },
  { name: "0.5", type: "number", description: "A fraction of the viewport along the drawer's axis, up to 1." },
  { name: '320 / "320px"', type: "number | string", description: "Pixels. Numbers above 1 are pixel values." },
  { name: '"20rem"', type: "string", description: "A multiple of the root font size." },
  { name: '"50%"', type: "string", description: "A percentage of the viewport." },
]

export const toneRows: PropRow[] = [
  { name: "solid", type: "default", description: "Filled accent — the primary action." },
  { name: "outline", type: "string", description: "Bordered — a secondary action." },
  { name: "ghost", type: "string", description: "Quiet — for an icon-only close button." },
]

export const driverRows: PropRow[] = [
  { name: "auto", type: "default", description: "Picks the driver for the device." },
  { name: "pointer", type: "string", description: "Follows touch, mouse and pen with a spring fitted to iOS." },
  { name: "scroll-snap", type: "string", description: "Uses the browser's own scrolling for bottom drawers." },
]

export const rootRows: PropRow[] = [
  { name: "open", type: "boolean", description: "Whether it's open. Bind with bind:open." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Starts open when uncontrolled." },
  { name: "snapPoint", type: "SnapPoint | null", description: "The point it rests on. Bind with bind:snapPoint." },
  { name: "snapPoints", type: "SnapPoint[]", default: '["content"]', description: 'Where it can rest. It opens at the first, or at defaultSnapPoint. "content" sizes the sheet to what\'s inside it.' },
  { name: "defaultSnapPoint", type: "SnapPoint", description: "The point it opens at when uncontrolled. It opens there again each time." },
  { name: "side", type: "DrawerSide", default: '"bottom"', description: "The edge it comes from." },
  { name: "modal", type: 'boolean | "trap-focus"', default: "true", description: "true makes the page inert and traps focus; trap-focus traps focus only; false leaves the page usable." },
  { name: "modalAbove", type: "SnapPoint", description: "At or below this point the page stays usable and undimmed. Above it, modal applies." },
  { name: "closeOnOutsidePress", type: "boolean", default: "true", description: "Whether a press outside, like on the backdrop, closes it. Defaults to false while the drawer isn't modal." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape, outside presses, swipes and the back gesture can close it." },
  { name: "driver", type: "DrawerDriver", default: '"auto"', description: "How it moves: pointer, scroll-snap, or auto." },
  { name: "expandOnScroll", type: "boolean", default: "true", description: "Dragging toward a larger point on scrollable content moves the sheet before the content scrolls." },
  { name: "physics", type: "Partial<SheetPhysics>", description: "Overrides spring, projection, rubber band and dim. Starts from sheetPhysics.ios." },
  { name: "themeColor", type: "boolean", default: "false", description: "Dims an existing meta theme-color with the backdrop." },
  { name: "preventEdgeSwipe", type: "boolean", default: "false", description: "Keeps presses near the screen's left and right edges from starting Safari's back swipe." },
  { name: "onOpenChange", type: "(open, details) => void", description: 'details.reason includes "swipe"; details.cancel() stops it; details.returnValue carries what closed it.' },
  { name: "onSnapPointChange", type: "(snapPoint, details) => void", description: "Runs when it moves to another point. details.cancel() makes a swipe spring back." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs after the sheet settles." },
  { name: "onDismissAttempt", type: "(details) => void", description: "Runs when a dismissal was refused, including a swipe." },
  { name: "pendingAnnouncement", type: "string", description: "What screen readers hear once a Close part's action has run for a second." },
  { name: "persistentElements", type: "(string | Element)[] | (() => Element[])", description: "Elements that stay usable while the page is inert." },
  { name: "controller", type: "DrawerController", description: "Open, close and move it from anywhere, and connect triggers and outlets outside it." },
  { name: "container", type: "DocumentFragment | Element | null", description: "Renders the backdrop and viewport into this element instead of in place." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const triggerRows: PropRow[] = [
  { name: "tone", type: '"solid" | "outline" | "ghost"', default: '"solid"', description: "Visual style." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops it from opening the drawer." },
  { name: "focusableWhenDisabled", type: "boolean", default: "false", description: "Keeps a disabled trigger in the tab order with aria-disabled." },
  { name: "payload", type: "unknown", description: "Data the content renders when this trigger opens it." },
  { name: "shortcut", type: "string", description: 'A keyboard shortcut that presses it, like "mod+k". Sets aria-keyshortcuts.' },
  { name: "controller", type: "DrawerController", description: "Connects a trigger outside the root, like one per table row." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
]

export const backdropRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes. Defaults to a fixed full-screen dim; the drawer drives its opacity, so don't set opacity yourself." },
  { name: "children", type: "Snippet<[state]>", description: "Optional content. state.interactive says the page behind is usable." },
  { name: "render", type: "Snippet<[{ props, state, children }]>", description: "Replaces the div with your own element." },
]

export const contentRows: PropRow[] = [
  { name: "initialFocus", type: "DialogInitialFocus", description: 'Where focus goes on open. "content" starts on the sheet so a field does not summon the keyboard.' },
  { name: "finalFocus", type: "PopupFocusTarget", description: "Where focus goes when it closes while focus is inside." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Keeps it in the page, hidden, while closed." },
  { name: "container", type: "DocumentFragment | Element | null", description: "Renders the sheet into this element instead of in place." },
  { name: "children", type: "Snippet<[state]>", description: "The sheet body. state carries snapPoint, expanded, dragging, side and interactive." },
  { name: "class", type: "string", description: "Extra classes. Leave translate and transition to the drawer." },
]

export const handleRows: PropRow[] = [
  { name: "aria-label", type: "string", description: 'Its accessible name, like "Resize". Required — it is a real button.' },
  { name: "children", type: "Snippet<[state]>", description: "Leave it empty for the grip bar. state.canExpand and state.canCollapse say which moves remain; state.snapPoint is the current point." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
]

export const titleDescriptionRows: PropRow[] = [
  { name: "children", type: "Snippet", description: "Title renders an h2 and names the drawer; description renders a p and describes it while rendered." },
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
]

export const closeRows: PropRow[] = [
  { name: "tone", type: '"solid" | "outline" | "ghost"', default: '"solid"', description: "Visual style." },
  { name: "value", type: "string", description: "Reported as returnValue in onOpenChange and by the controller." },
  { name: "action", type: "(event, details) => unknown", description: "Runs before it closes. A returned Promise keeps the drawer open and sets data-pending, aria-busy and aria-disabled; a rejection sets state.error." },
  { name: "children", type: "Snippet<[state]>", description: "Button content. state.pending and state.error describe the running action." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
]

export const shortcutRows: PropRow[] = [
  { name: "shortcut", type: "string", description: "The keys to show. Inside a trigger it defaults to the trigger's shortcut." },
  { name: "children", type: "Snippet<[state]>", description: "state.text is the shortcut formatted for this platform. Hidden from screen readers, which hear aria-keyshortcuts." },
  { name: "class", type: "string", description: "Extra classes merged onto the span." },
]

export const outletRows: PropRow[] = [
  { name: "keyframes", type: "DrawerKeyframes", description: "Keyframes it plays as the sheet expands, like { scale: [1, 0.94] }: first while collapsed, last at the largest point. Transforms and opacity run on the compositor." },
  { name: "controller", type: "DrawerController", description: "Connects an outlet outside the root, like the app's shell." },
  { name: "children", type: "Snippet<[state]>", description: "The element that follows the sheet. state.open says whether the drawer is open." },
  { name: "class", type: "string", description: "Extra classes. Defaults to block with a top transform origin." },
]
