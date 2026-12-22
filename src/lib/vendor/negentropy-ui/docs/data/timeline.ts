import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const orientationRows: PropRow[] = [
  { name: "vertical", type: "default", description: "Events stack in a column; Up/Down move between them." },
  { name: "horizontal", type: "string", description: "Events run in a row; Left/Right move between them and swap in right-to-left text." },
]

export const statusRows: PropRow[] = [
  { name: "complete", type: "string", description: "Filled accent marker and connector — the event is done." },
  { name: "current", type: "string", description: "Accent marker with a soft halo; sets aria-current='step' and takes the tab stop first." },
  { name: "upcoming", type: "string", description: "Dashed marker — the event has not happened yet." },
  { name: "undefined", type: "default", description: "No status: a plain outlined marker, for a feed or changelog." },
]

export const listFeedRows: PropRow[] = [
  { name: "feed={false}", type: "default", description: "A list of listitems. Page Down does nothing." },
  { name: "feed", type: "boolean", description: "A feed of articles with aria-posinset/aria-setsize; Page Down and Page Up move between them." },
  { name: "loop={false}", type: "boolean", description: "Arrow keys stop at either end instead of wrapping." },
]

export const rootRows: PropRow[] = [
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"vertical"', description: "Which arrow keys move between events." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap from the last event to the first." },
  { name: "feed", type: "boolean", default: "false", description: "Render a feed of articles instead of a list; enables Page Down/Page Up." },
  { name: "busy", type: "boolean", default: "false", description: "Sets aria-busy while a feed loads or changes events. Only a feed reads it." },
  { name: "controller", type: "TimelineController", description: "Focus an event from anywhere via createTimelineController()." },
  { name: "aria-label", type: "string", description: "Accessible name for the list or feed." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
  { name: "class", type: "string", description: "Extra classes merged onto the element (user wins)." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "string", description: "Names the event for controller.focus(). Generated when left out." },
  { name: "status", type: '"complete" | "current" | "upcoming"', description: "Where the event stands. 'current' sets aria-current='step' and takes the tab stop first." },
  { name: "class", type: "string", description: "Extra classes merged onto the item." },
]

export const markerRows: PropRow[] = [
  { name: "children", type: "Snippet<[state]>", description: "Marker content, typically an icon. Both parts are aria-hidden." },
  { name: "class", type: "string", description: "Extra classes. Status arrives as data-complete/data-current/data-upcoming." },
]

export const textRows: PropRow[] = [
  { name: "datetime", type: "string", description: "TimelineTime only: the machine-readable date on the <time> element." },
  { name: "children", type: "Snippet<[state]>", description: "The text. The title names the event; time and description describe it." },
  { name: "render", type: "Snippet", description: "Swap the element, e.g. render the title as an h3. Spread props onto it." },
  { name: "class", type: "string", description: "Extra classes merged onto the element." },
]

export const controllerRows: PropRow[] = [
  { name: "focus(value?)", type: "(value?: string) => void", description: "Moves focus to an event by its value, or to the event holding the tab stop." },
]
