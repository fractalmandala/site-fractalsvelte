import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const toneRows: PropRow[] = [
  { name: "accent", type: "default", description: "The brand accent fill." },
  { name: "success", type: "string", description: "A positive reading, like healthy usage." },
  { name: "warning", type: "string", description: "A reading nearing its limit." },
  { name: "danger", type: "string", description: "A reading at or over its limit." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "number", description: "The reading. Required. Outside min/max the fill, percentage and aria-valuenow are clamped; state keeps the value as given." },
  { name: "min", type: "number", default: "0", description: "The lowest value." },
  { name: "max", type: "number", default: "100", description: "The highest value." },
  { name: "format", type: "NumberFormat", description: "Intl.NumberFormat options or a function. Percent style shows the position between min and max; other styles show the value itself." },
  { name: "locale", type: "string", description: "Locale for formatting. Defaults to the page lang, then the browser language." },
  { name: "getValueLabel", type: "(value, details) => string", description: "The text screen readers announce. details carries formatted, percent, min and max." },
  { name: "aria-label", type: "string", description: "Names the meter when no MeterLabel is rendered." },
]

export const labelRows: PropRow[] = [
  { name: "children", type: "Snippet<[MeterState]>", description: "The visible name; also names the meter for screen readers." },
  { name: "render", type: "Snippet", description: "Replace the span element; receives props, state and children." },
]

export const valueRows: PropRow[] = [
  { name: "children", type: "Snippet<[MeterValueState]>", description: "Custom content; state.text is the formatted value. Renders state.text by default. Hidden from screen readers." },
  { name: "render", type: "Snippet", description: "Replace the span element; receives props, state and children." },
]

export const trackRows: PropRow[] = [
  { name: "class", type: "string", description: "Merged with the wrapper classes; give it a height, background and width." },
  { name: "render", type: "Snippet", description: "Replace the track element; receives props, state and children." },
]

export const indicatorRows: PropRow[] = [
  { name: "tone", type: '"accent" | "success" | "warning" | "danger"', default: '"accent"', description: "Fill color from the semantic palette." },
  { name: "render", type: "Snippet", description: "Replace the indicator element; receives props, state and children. The primitive still writes the inline width." },
]
