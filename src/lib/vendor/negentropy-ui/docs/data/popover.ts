import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const triggerToneRows: PropRow[] = [
  { name: "outline", type: "default", description: "Bordered — the usual way to open a panel." },
  { name: "solid", type: "string", description: "Filled accent — a primary action." },
  { name: "ghost", type: "string", description: "Quiet — for a trigger inside a row or toolbar." },
]

export const triggerSizeRows: PropRow[] = [
  { name: "md", type: "default", description: "h-9 with px-4." },
  { name: "sm", type: "string", description: "h-8 with px-3 and smaller text." },
  { name: "lg", type: "string", description: "h-11 with px-6." },
  { name: "icon", type: "string", description: "A 9×9 square for a single icon. Give it an aria-label." },
]

export const closeToneRows: PropRow[] = [
  { name: "solid", type: "default", description: "Filled accent — the primary action." },
  { name: "outline", type: "string", description: "Bordered — a secondary action." },
  { name: "ghost", type: "string", description: "Quiet — for an icon-only close button." },
]

export const presentationRows: PropRow[] = [
  { name: "popover", type: "default", description: "Always an anchored panel." },
  { name: "auto", type: "string", description: "A sheet on small touch screens, a popover otherwise. Decided each time it opens; the server renders a popover." },
  { name: "sheet", type: "string", description: "Slides up from the bottom and can be swiped away. The wrapper widens it and rounds only the top corners." },
]

export const rootRows: PropRow[] = [
  { name: "open", type: "boolean", description: "Whether it's open. Bind with bind:open." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Starts open when uncontrolled." },
  { name: "modal", type: 'boolean | "trap-focus"', default: "false", description: "false leaves the page usable and closes when focus leaves; true also traps focus, locks scroll and makes the page inert; trap-focus traps focus only. Defaults to true while it presents as a sheet." },
  { name: "presentation", type: '"auto" | "popover" | "sheet"', default: '"popover"', description: "How it presents. auto is a sheet on small touch screens; decided each time it opens, and the server renders popover for auto." },
  { name: "openOnHover", type: "boolean", default: "false", description: "Resting the pointer on the trigger opens it. Pressing still works." },
  { name: "delay", type: "number", default: "300", description: "Milliseconds the pointer rests before it opens, with openOnHover." },
  { name: "closeDelay", type: "number", default: "0", description: "Milliseconds before it closes once the pointer leaves it and its trigger." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape, an outside press, focus or the window leaving, back and a sheet's swipe can close it." },
  { name: "onOpenChange", type: "(open, details) => void", description: "details.reason says why and details.cancel() stops it." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs after the open or close animation finishes." },
  { name: "onPayloadChange", type: "(payload, details) => void", description: "Runs when another payload opens it or takes the open one over. details.cancel() keeps the previous payload." },
  { name: "onDismissAttempt", type: "(details) => void", description: "Runs when dismissible refused a deliberate dismissal. Ask 'Discard changes?' here." },
  { name: "controller", type: "PopoverController", description: "Open, close and inspect from anywhere, and connect triggers outside it. Create with createPopoverController()." },
  { name: "container", type: "DocumentFragment | Element | null", description: "Renders the popup into this element instead of in place. Nested popups stay inside their parent." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const triggerRows: PropRow[] = [
  { name: "tone", type: '"solid" | "outline" | "ghost"', default: '"outline"', description: "Visual style." },
  { name: "size", type: '"sm" | "md" | "lg" | "icon"', default: '"md"', description: "Height and padding. icon is a square for one icon." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops it from opening the popover." },
  { name: "focusableWhenDisabled", type: "boolean", default: "false", description: "Keeps a disabled trigger in the tab order with aria-disabled, so a tooltip can say why." },
  { name: "payload", type: "unknown", description: "Data the content renders when this trigger opens it, like the row it belongs to." },
  { name: "shortcut", type: "string", description: 'A keyboard shortcut that presses it, like "mod+i". Sets aria-keyshortcuts.' },
  { name: "controller", type: "PopoverController", description: "Connects a trigger outside the root, like one per table row." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
]

export const contentRows: PropRow[] = [
  { name: "side", type: '"top" | "right" | "bottom" | "left" | "start" | "end"', default: '"bottom"', description: "Which side of the anchor it opens on. Flips when there isn't room. start and end follow the writing direction." },
  { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "How it lines up along that side. start and end follow the reading direction." },
  { name: "sideOffset", type: "number", default: "4", description: "Gap between the anchor and the panel, in pixels." },
  { name: "alignOffset", type: "number", default: "0", description: "Shift along the anchor, in pixels." },
  { name: "collisionPadding", type: "number", default: "8", description: "Space to keep from the viewport edges, in pixels." },
  { name: "arrowPadding", type: "number", default: "6", description: "Space between the arrow and the panel's corners, in pixels." },
  { name: "anchor", type: "string | Anchor | null", description: "Positions against this instead of the trigger: an element, a selector, a point like { x, y }, or anything with getBoundingClientRect(). Read on every check, so it can move." },
  { name: "initialFocus", type: "PopoverInitialFocus", default: '"auto"', description: "Where focus goes on open. Hover never moves focus; a touch open focuses the panel so no keyboard appears." },
  { name: "finalFocus", type: "PopoverFinalFocus", default: '"trigger"', description: "Where focus goes when it closes while focus is inside." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Keeps it in the page, hidden, while closed." },
  { name: "container", type: "DocumentFragment | Element | null", description: "Renders the popup into this element instead of in place." },
  { name: "children", type: "Snippet<[state]>", description: "The panel body. state.payload carries the data from the trigger or controller." },
  { name: "class", type: "string", description: "Extra classes. Leave position, inset, margin and translate to the ui-sdk." },
]

export const arrowRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes. Defaults to an 8px square rotated 45°, with the panel's fill and the two outward borders, offset per data-side." },
  { name: "children", type: "Snippet<[state]>", description: "Optional content. state.open says whether the popover is open." },
  { name: "render", type: "Snippet<[{ props, state, children }]>", description: "Replaces the div with your own element." },
]

export const titleDescriptionRows: PropRow[] = [
  { name: "children", type: "Snippet", description: "Title renders an h2 and names the panel; description renders a p and describes it while rendered." },
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
]

export const closeRows: PropRow[] = [
  { name: "tone", type: '"solid" | "outline" | "ghost"', default: '"solid"', description: "Visual style." },
  { name: "children", type: "Snippet", description: "Button content. It closes the popover and returns focus to the trigger." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
]

export const shortcutRows: PropRow[] = [
  { name: "shortcut", type: "string", description: "The keys to show. Inside a trigger it defaults to the trigger's shortcut." },
  { name: "children", type: "Snippet<[state]>", description: "state.text is the shortcut formatted for this platform. Hidden from screen readers, which hear aria-keyshortcuts." },
  { name: "class", type: "string", description: "Extra classes merged onto the span." },
]
