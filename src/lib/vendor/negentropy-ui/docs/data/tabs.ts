import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const variantRows: PropRow[] = [
  { name: "underline", type: "default", description: "Tabs sit on a baseline; the selected tab is underlined with the accent." },
  { name: "pills", type: "string", description: "A tinted track; the selected tab is a raised pill." },
]

export const orientationRows: PropRow[] = [
  { name: "horizontal", type: "default", description: "Left/Right arrow keys move between tabs." },
  { name: "vertical", type: "string", description: "Up/Down arrow keys move between tabs; list stacks as a column." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "string | null", description: "Selected tab. Bind with bind:value to control." },
  { name: "defaultValue", type: "string | null", description: "Initial tab when uncontrolled. Defaults to the first enabled tab." },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Which arrow keys move between tabs." },
  { name: "activation", type: '"automatic" | "manual"', default: '"automatic"', description: "Automatic selects on focus; manual waits for Enter/Space." },
  { name: "loop", type: "boolean", default: "true", description: "Arrow keys wrap from last to first." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when selection wants to change. details.cancel() stops it." },
  { name: "controller", type: "TabsController", description: "Select tabs from anywhere via createTabsController()." },
]

export const listRows: PropRow[] = [
  { name: "variant", type: '"underline" | "pills"', default: '"underline"', description: "Visual style of the list and its tabs." },
  { name: "aria-label", type: "string", description: "Accessible name for the tab list." },
]

export const tabRows: PropRow[] = [
  { name: "value", type: "string", description: "Unique value matching its panel. Required." },
  { name: "disabled", type: "boolean", default: "false", description: "Focusable but not selectable." },
]

export const panelRows: PropRow[] = [
  { name: "value", type: "string", description: "Matches the tab that shows this panel. Required." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Keep the panel in the page, hidden, while not selected." },
]
