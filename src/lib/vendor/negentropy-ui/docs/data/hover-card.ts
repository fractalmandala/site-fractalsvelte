import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sideRows: PropRow[] = [
  { name: "bottom", type: "default", description: "Below the trigger. Flips to top when there is no room." },
  { name: "top", type: "string", description: "Above the trigger." },
  { name: "left", type: "string", description: "Before the trigger in the reading direction." },
  { name: "right", type: "string", description: "After the trigger in the reading direction." },
  { name: "start / end", type: "string", description: "Logical sides that follow the writing direction, so they mirror in right-to-left text." },
]

export const alignRows: PropRow[] = [
  { name: "center", type: "default", description: "Centred on the trigger." },
  { name: "start", type: "string", description: "Lines up with the trigger's leading edge." },
  { name: "end", type: "string", description: "Lines up with the trigger's trailing edge." },
]

export const rootRows: PropRow[] = [
  { name: "open", type: "boolean", description: "Whether the card is open. Bind with bind:open to control it." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the card starts open, when uncontrolled." },
  { name: "delay", type: "number", default: "600", description: "Milliseconds the pointer rests on the trigger, or keyboard focus stays on it, before the card opens." },
  { name: "closeDelay", type: "number", default: "300", description: "Milliseconds before the card closes once the pointer leaves the trigger and the card." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops the card from opening. The trigger keeps working as a link." },
  { name: "controller", type: "HoverCardController", description: "Open, close and inspect the card from anywhere, and connect triggers outside it. Create one with createHoverCardController()." },
  { name: "container", type: "PopupContainer", description: "Renders the popup into this element instead of in place." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when the card wants to open or close. details.reason says why; details.cancel() stops it." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs once the card has finished opening or closing, after any animation." },
  { name: "onPayloadChange", type: "(payload, details) => void", description: "Runs when the payload changes, including a takeover of the open card, which fires no onOpenChange. details.cancel() keeps the previous payload." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason." },
]

export const triggerRows: PropRow[] = [
  { name: "href", type: "string", description: "The link it follows on Enter or a tap. The part renders an <a>." },
  { name: "payload", type: "unknown", description: "Data for the content to render when this trigger opens the card, like the profile it links to." },
  { name: "controller", type: "HoverCardController", description: "Connects a trigger outside the card, like every author link in a feed, to the card with this controller." },
  { name: "children", type: "Snippet<[HoverCardTriggerState]>", description: "The link's content. state.open says whether the card is open from this trigger." },
]

export const contentRows: PropRow[] = [
  { name: "side", type: '"top" | "bottom" | "left" | "right" | "start" | "end"', default: '"bottom"', description: "Which side of the trigger the card opens on. Flips when there is no room." },
  { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "How the card lines up with the trigger along that side." },
  { name: "sideOffset", type: "number", default: "4", description: "Gap between the trigger and the card, in pixels." },
  { name: "alignOffset", type: "number", default: "0", description: "Shift along the trigger, in pixels." },
  { name: "collisionPadding", type: "number", default: "8", description: "Space to keep from the viewport edges, in pixels." },
  { name: "arrowPadding", type: "number", default: "6", description: "Space to keep between the arrow and the card's corners, in pixels." },
  { name: "anchor", type: "Anchor | string | null", description: "Positions against this instead of the trigger: an element, a CSS selector, a point like { x, y }, or anything with getBoundingClientRect(). Read on every check, so it can move." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Keeps the card in the page, hidden, while closed, for animation libraries that drive the exit from state." },
  { name: "container", type: "PopupContainer", description: "Renders the popup into this element instead of in place." },
  { name: "children", type: "Snippet<[HoverCardContentState<Payload>]>", description: "The card's content. state carries open and the payload of the last open, typed by the component's Payload generic." },
]

export const arrowRows: PropRow[] = [
  { name: "class", type: "string", description: "Merged with the wrapper classes: a 10px square rotated 45°, with the border on the two edges facing away from the card. The ui-sdk sets its position and along-edge offset." },
  { name: "children", type: "Snippet<[HoverCardArrowState]>", description: "Replaces the arrow's content. state.open is false as soon as the card starts closing." },
]

export const controllerRows: PropRow[] = [
  { name: "isOpen", type: "() => boolean", description: "Whether it is open. False as soon as it starts closing, while it still animates out." },
  { name: "setOpen", type: "(open, options?) => boolean", description: "Opens or closes it. Returns false when canceled or already in that state." },
  { name: "open", type: "(options?) => Promise<PopupResult>", description: "Opens it and resolves once it closes, with why and any return value. Accepts payload and anchor. Resolves exactly once and never rejects." },
  { name: "close", type: "(options?) => boolean", description: "Closes it. returnValue is passed to the promise open() returned." },
  { name: "toggle", type: "(options?) => boolean", description: "Opens when closed, closes when open." },
  { name: "getPayload", type: "() => Payload | undefined", description: "The payload of the last open, from a controller or the trigger that opened it." },
  { name: "focus", type: "() => void", description: "Moves focus to the trigger that opened it last, or the first trigger." },
]

export const stateRows: PropRow[] = [
  { name: "HoverCardTriggerState", type: "{ open }", description: "Whether the card is open from this trigger." },
  { name: "HoverCardContentState<Payload>", type: "{ open, payload }", description: "open is false while it animates out. payload is the last open's data, typed as the controller's Payload." },
  { name: "HoverCardArrowState", type: "{ open }", description: "False as soon as the card starts closing, while it still animates out." },
]
