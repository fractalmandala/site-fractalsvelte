import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const typeRows: PropRow[] = [
  { name: "hover", type: "default", description: "While the pointer is over the area, or while scrolling." },
  { name: "scroll", type: "string", description: "While its own axis scrolls, or its thumb is dragged." },
  { name: "auto", type: "string", description: "Whenever the content overflows on its axis." },
  { name: "always", type: "string", description: "Always, even when the content fits, with no thumb then." },
]

export const orientationRows: PropRow[] = [
  { name: "vertical", type: "default", description: "Sits over the viewport's inline-end edge and scrolls the block axis." },
  { name: "horizontal", type: "string", description: "Sits over the bottom edge and scrolls the inline axis." },
]

export const cssVarRows: PropRow[] = [
  { name: "--scroll-area-overflow-y-start", type: "length", description: "How far the content reaches above the view. Grow a top fade with it." },
  { name: "--scroll-area-overflow-y-end", type: "length", description: "How far the content reaches below the view." },
  { name: "--scroll-area-overflow-x-start", type: "length", description: "How far the content reaches past the inline start." },
  { name: "--scroll-area-overflow-x-end", type: "length", description: "How far the content reaches past the inline end." },
  { name: "--scroll-area-progress-y", type: "0 to 1", description: "How far down the view is. A reading progress bar can scale with it." },
  { name: "--scroll-area-progress-x", type: "0 to 1", description: "How far along the inline axis the view is." },
]

export const rootRows: PropRow[] = [
  { name: "type", type: '"hover" | "scroll" | "auto" | "always"', default: '"hover"', description: "When the scrollbars show. Each scrollbar gets data-visible while it should." },
  { name: "scrollHideDelay", type: "number", default: "600", description: "How long scrollbars stay after they stop being needed, in ms, with scroll and hover." },
  { name: "stickToEnd", type: "boolean", default: "false", description: "Keeps the end in view as content grows. Scrolling toward the start lets go." },
  { name: "controller", type: "ScrollAreaController", description: "Scroll and read the area from anywhere via createScrollAreaController()." },
  { name: "class", type: "string", description: "Extra classes. Give the root a size; it defaults to h-64 w-full." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
]

export const viewportRows: PropRow[] = [
  { name: "role", type: "string", description: 'Make it a landmark with role="region" and an aria-label, or role="log" for a chat.' },
  { name: "aria-label", type: "string", description: "Accessible name for the scrolling region." },
  { name: "onscroll", type: "(event) => void", description: "Native scroll event, for reading the controller's position." },
  { name: "class", type: "string", description: "Extra classes. It fills the root; ui-sdk sets its overflow." },
]

export const contentRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes. Defaults to px-4 py-3 text-sm; pass p-0 for a full-bleed table." },
  { name: "children", type: "Snippet<[state]>", description: "The content to scroll." },
]

export const scrollbarRows: PropRow[] = [
  { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "The axis it scrolls. Its thumb follows it." },
  { name: "class", type: "string", description: "Extra classes merged onto the track." },
]

export const thumbRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes. The thumb sizes and moves itself from its scrollbar's CSS variables." },
  { name: "render", type: "Snippet", description: "Swap the element, spreading the supplied props." },
]

export const scrollToEndRows: PropRow[] = [
  { name: "children", type: "Snippet<[state]>", description: "The button's label, e.g. Jump to latest. Name it with its content." },
  { name: "class", type: "string", description: "Extra classes. It is inert and faded out while the view is at the end." },
]

export const controllerRows: PropRow[] = [
  { name: "scrollToEnd(options?)", type: "(options?) => void", description: "Scrolls to the bottom, or the inline end when only that axis overflows. With stickToEnd it sticks again." },
  { name: "scrollToStart(options?)", type: "(options?) => void", description: "Scrolls to the top, or the inline start." },
  { name: "isAtEnd() / isAtStart()", type: "() => boolean", description: "Reads the position now, even inside a scroll event before the attributes catch up." },
  { name: "isSticking()", type: "() => boolean", description: "Whether the view follows the end as content grows." },
  { name: "options.behavior", type: '"instant" | "smooth"', description: "smooth eases there, and is instant when the user prefers reduced motion." },
]

export const stateRows: PropRow[] = [
  { name: "overflowX / overflowY", type: "boolean", description: "Root, viewport and content: whether the content is wider or taller than the viewport." },
  { name: "atStart / atEnd", type: "boolean", description: "Whether the view is at the start or the end." },
  { name: "scrolling / hovering", type: "boolean", description: "Whether the user is scrolling now, or a mouse or pen is over the area." },
  { name: "sticking", type: "boolean", description: "Whether the view follows the end with stickToEnd." },
  { name: "visible / dragging", type: "boolean", description: "Scrollbar: whether it should show, and whether its thumb is dragged. Thumb: dragging only." },
]
