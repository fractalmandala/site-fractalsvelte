import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const toneRows: PropRow[] = [
  { name: "solid", type: "default", description: "Filled accent — the primary action." },
  { name: "outline", type: "string", description: "Bordered, transparent fill — secondary." },
  { name: "ghost", type: "string", description: "No fill or border — tertiary / toolbar." },
  { name: "soft", type: "string", description: "Tinted accent fill — low emphasis." },
  { name: "danger", type: "string", description: "Destructive action." },
]

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", default: "h-8", description: "Compact." },
  { name: "md", type: "default", default: "h-9", description: "Default." },
  { name: "lg", type: "string", default: "h-11", description: "Prominent." },
  { name: "icon", type: "string", default: "h-9 w-9", description: "Square, for a single icon. Add aria-label." },
]

export const negentropyRows: PropRow[] = [
  { name: "tone", type: '"solid" | "outline" | "ghost" | "soft" | "danger"', default: '"solid"', description: "Visual style." },
  { name: "size", type: '"sm" | "md" | "lg" | "icon"', default: '"md"', description: "Height and padding." },
  { name: "class", type: "string", description: "Extra classes merged onto the element (user wins)." },
]

export const sdkRows: PropRow[] = [
  { name: "disabled", type: "boolean", default: "false", description: "Stops presses and leaves the tab order, unless focusableWhenDisabled." },
  { name: "focusableWhenDisabled", type: "boolean", default: "false", description: "Keeps a disabled button focusable with aria-disabled." },
  { name: "type", type: '"button" | "reset" | "submit"', default: '"button"', description: "Native form behavior." },
  { name: "pendingAnnouncement", type: "string", default: '"Loading"', description: "Announced after a second of pending. Empty string silences it." },
  { name: "onclick", type: "(event, { source }) => unknown", description: "Press handler. Return a Promise to stay pending until it settles." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
]

export const stateRows: PropRow[] = [
  { name: "disabled", type: "boolean", description: "Disabled by option or a disabled fieldset." },
  { name: "pending", type: "boolean", description: "The last press's Promise is still running." },
  { name: "error", type: "unknown", description: "Why the last press failed. Cleared by the next press." },
]
