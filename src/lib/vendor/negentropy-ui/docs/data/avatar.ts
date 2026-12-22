import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "size-8", description: "Compact — comment threads and dense lists." },
  { name: "md", type: "default", default: "size-10", description: "Default — member lists and account menus." },
  { name: "lg", type: "string", default: "size-12", description: "Prominent — profile headers." },
  { name: "xl", type: "string", default: "size-16", description: "Large — a single account card." },
]

export const loadingStatusRows: PropRow[] = [
  { name: "idle", type: "string", description: "No image source yet." },
  { name: "loading", type: "string", description: "The image has a source and is fetching." },
  { name: "loaded", type: "string", description: "The image loaded and replaced the fallback." },
  { name: "error", type: "string", description: "The image failed or has no source; the fallback stays." },
]

export const rootRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg" | "xl"', default: '"md"', description: "Negentropy prop: the box size. Image and fallback fill it." },
  { name: "onLoadingStatusChange", type: "(status, details) => void", description: 'Runs on "loading", "loaded", "error" and "idle". details.reason is image-load, image-error or src-change; details.event is the load/error event, or undefined when known at once.' },
  { name: "debug", type: "boolean", default: "false", description: "Logs every status change with its reason in development." },
  { name: "class", type: "string", description: "Extra classes merged onto the root (user wins)." },
  { name: "render", type: "Snippet<[{ props, state, children }]>", description: "Swap the root element, e.g. a button. Spread props onto it." },
]

export const imageRows: PropRow[] = [
  { name: "src", type: "string", description: "The image source. A real img, so fetching starts before hydration." },
  { name: "alt", type: "string", description: "Alternative text. Use an empty alt when a visible name already identifies the person." },
  { name: "srcset / sizes", type: "string", description: "Responsive sources, passed to the same img." },
  { name: "loading", type: '"eager" | "lazy"', description: 'Use "lazy" for avatars farther down the page.' },
  { name: "crossorigin / referrerpolicy", type: "string", description: "Fetch credentials and referrer policy, applied before the source." },
]

export const fallbackRows: PropRow[] = [
  { name: "delay", type: "number", default: "0", description: "Milliseconds to wait before showing, so a fast image never flashes initials. Without it the fallback shows at once, server markup included." },
  { name: "children", type: "Snippet<[AvatarState]>", description: "Initials or an icon. Receives loadingStatus to vary the content on error." },
  { name: "class", type: "string", description: "Extra classes merged onto the fallback." },
]
