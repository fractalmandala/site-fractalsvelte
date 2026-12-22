import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const triggerToneRows: PropRow[] = [
  { name: "outline", type: "default", description: "Bordered — a labelled button with a hint." },
  { name: "solid", type: "string", description: "Filled accent — a primary action." },
  { name: "ghost", type: "string", description: "Quiet — the usual choice for an icon-only toolbar button." },
]

export const triggerSizeRows: PropRow[] = [
  { name: "md", type: "default", description: "h-9 with px-4." },
  { name: "sm", type: "string", description: "h-8 with px-3 and smaller text." },
  { name: "lg", type: "string", description: "h-11 with px-6." },
  { name: "icon", type: "string", description: "A 9×9 square for a single icon." },
]

export const typeRows: PropRow[] = [
  { name: "auto", type: "default", description: "Names a trigger with no name of its own, like an icon button; describes any other." },
  { name: "label", type: "string", description: "Always names the trigger. Use it when the tooltip repeats truncated text, so it isn't heard twice." },
  { name: "description", type: "string", description: "Always adds a description, leaving the trigger's own name alone." },
]

export const rootRows: PropRow[] = [
  { name: "open", type: "boolean", description: "Whether it's open. Bind with bind:open." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Starts open when uncontrolled." },
  { name: "delay", type: "number", default: "600", description: "Milliseconds the pointer rests before it opens. While another tooltip is open, or was a moment ago, the next opens at once — no provider needed." },
  { name: "closeDelay", type: "number", default: "0", description: "Milliseconds before it closes once the pointer leaves the trigger and the tooltip." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops the tooltip from opening. The trigger keeps working." },
  { name: "toggleable", type: "boolean", default: "false", description: "Pressing the trigger opens and closes it, so touch screens can show it too. For info buttons whose only job is the tip; the text is announced when a press opens it." },
  { name: "closeOnPress", type: "boolean", default: "true", description: "Whether pressing the trigger closes it. Set false for a copy button whose tooltip turns into Copied." },
  { name: "type", type: '"label" | "description"', description: "Whether it names its trigger or describes it. Defaults to naming an unnamed trigger." },
  { name: "shortcut", type: "string", description: 'The shortcut of what the trigger does, like "mod+s", as a hint. Sets aria-keyshortcuts; does not bind the keys.' },
  { name: "onOpenChange", type: "(open, details) => void", description: "details.reason says why and details.cancel() stops it. Cancel here to show a tooltip only when text is truncated." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs after the open or close animation finishes." },
  { name: "onPayloadChange", type: "(payload, details) => void", description: "Runs when another payload opens it or takes the open one over. details.cancel() keeps the previous payload." },
  { name: "controller", type: "TooltipController", description: "Open, close and inspect from anywhere, and connect triggers outside it. Create with createTooltipController()." },
  { name: "container", type: "DocumentFragment | Element | null", description: "Renders the popup into this element instead of in place." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development." },
]

export const triggerRows: PropRow[] = [
  { name: "tone", type: '"solid" | "outline" | "ghost"', default: '"outline"', description: "Visual style." },
  { name: "size", type: '"sm" | "md" | "lg" | "icon"', default: '"md"', description: "Height and padding. icon is a square for one icon." },
  { name: "payload", type: "unknown", description: "Data the content renders when this trigger opens it, like its label in a shared toolbar." },
  { name: "controller", type: "TooltipController", description: "Connects a trigger outside the root to the same tooltip." },
  { name: "aria-label", type: "string", description: "Its own name. Required when several triggers share one tooltip, since only the trigger that opened it is described." },
  { name: "children", type: "Snippet<[state]>", description: "Button content. state.open says whether the tooltip is open from this trigger." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
]

export const contentRows: PropRow[] = [
  { name: "side", type: '"top" | "right" | "bottom" | "left" | "start" | "end"', default: '"top"', description: "Which side of the anchor it opens on. Flips when there isn't room." },
  { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "How it lines up along that side. start and end follow the reading direction." },
  { name: "sideOffset", type: "number", default: "4", description: "Gap between the anchor and the tooltip, in pixels." },
  { name: "alignOffset", type: "number", default: "0", description: "Shift along the anchor, in pixels." },
  { name: "collisionPadding", type: "number", default: "8", description: "Space to keep from the viewport edges, in pixels." },
  { name: "arrowPadding", type: "number", default: "6", description: "Space between the arrow and the tooltip's corners, in pixels." },
  { name: "anchor", type: "string | Anchor | null", description: "Positions against this instead of the trigger: an element, a selector, a point like { x, y }, or anything with getBoundingClientRect()." },
  { name: "container", type: "DocumentFragment | Element | null", description: "Renders the popup into this element instead of in place." },
  { name: "children", type: "Snippet<[state]>", description: "The tip. state.payload carries the trigger's data; state.instant says it opened at once. The content renders before the first open, so handle an undefined payload." },
  { name: "class", type: "string", description: "Extra classes. Leave position, inset, margin, translate and display to the ui-sdk." },
]

export const arrowRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes. Defaults to an 8px square rotated 45°, with the tooltip's fill and the two outward borders, offset per data-side." },
  { name: "children", type: "Snippet<[state]>", description: "Optional content. state.open says whether the tooltip is open." },
  { name: "render", type: "Snippet<[{ props, state, children }]>", description: "Replaces the div with your own element." },
]

export const shortcutRows: PropRow[] = [
  { name: "shortcut", type: "string", description: "The keys to show. Defaults to the tooltip's shortcut." },
  { name: "children", type: "Snippet<[state]>", description: "state.text is the shortcut formatted for this platform: ⌘S on Apple, Ctrl+S elsewhere. Empty without one." },
  { name: "class", type: "string", description: "Extra classes merged onto the span." },
]
