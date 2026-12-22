import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const variantRows: PropRow[] = [
  { name: "solid", type: "default", description: "A filled 1px line in the border token." },
  { name: "dashed", type: "string", description: "A dashed 1px rule in the border token." },
]

export const orientationRows: PropRow[] = [
  { name: "horizontal", type: "default", description: "Full width, 1px tall. Divides stacked groups." },
  { name: "vertical", type: "string", description: "1px wide, stretched to the row's height. Divides items in a row." },
]

export const semanticsRows: PropRow[] = [
  { name: "default", type: 'role="separator"', description: "Announced with aria-orientation. Use when the division carries meaning." },
  { name: "decorative", type: 'role="none"', description: "Skipped by screen readers. Use only when surrounding content already conveys the division." },
]

export const separatorRows: PropRow[] = [
  { name: "variant", type: '"solid" | "dashed"', default: '"solid"', description: "Negentropy visual style." },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Which way the line runs." },
  { name: "decorative", type: "boolean", default: "false", description: 'Hides it from assistive technology with role="none", for a line that is only visual.' },
  { name: "class", type: "string", description: "Extra classes merged onto the element (user wins)." },
  { name: "render", type: "Snippet", description: "Swap the element, e.g. an hr, spreading the supplied props." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
]

export const stateRows: PropRow[] = [
  { name: "orientation", type: '"horizontal" | "vertical"', description: "Which way the line runs." },
]
