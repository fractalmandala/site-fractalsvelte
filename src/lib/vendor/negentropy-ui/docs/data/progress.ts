import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", description: "A 10px rail with 1px padding, for dense lists and table cells." },
  { name: "md", type: "default", description: "A 14px rail with 2px padding. The everyday bar." },
  { name: "lg", type: "string", description: "A 20px rail with 3px padding, for a hero upload or onboarding step." },
]

export const toneRows: PropRow[] = [
  { name: "accent", type: "default", description: "The brand accent fill." },
  { name: "success", type: "string", description: "A positive fill, for work that is going well or nearly done." },
  { name: "warning", type: "string", description: "A caution fill, for a budget or quota running low." },
  { name: "danger", type: "string", description: "A destructive fill, for retries or a failing task." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "number | null", default: "null", description: "How far the task has come, between min and max. Null makes the bar indeterminate. Not bindable." },
  { name: "min", type: "number", default: "0", description: "The lowest value." },
  { name: "max", type: "number", default: "100", description: "The highest value." },
  { name: "format", type: "NumberFormat", default: '{ style: "percent" }', description: "Intl.NumberFormat options, or a function of the value. A percent style reports the position between min and max; any other style reports the value itself." },
  { name: "locale", type: "string", description: "Locale for digits and separators. Defaults to the page lang, then the browser language, once interactive; server markup uses English." },
  { name: "getValueLabel", type: "(value, details) => string", description: "Text screen readers announce instead of the formatted value. details carries formatted, percent, min and max." },
  { name: "aria-label", type: "string", description: "Names the bar when there is no visible ProgressLabel." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development builds." },
]

export const trackRows: PropRow[] = [
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Height and inner padding of the rail." },
  { name: "tone", type: '"accent" | "success" | "warning" | "danger"', default: '"accent"', description: "Colour of the indicator, set on the track as data-tone." },
  { name: "class", type: "string", description: "Merged with the wrapper classes through cn()." },
]

export const indicatorRows: PropRow[] = [
  { name: "class", type: "string", description: "Merged with the wrapper classes. The primitive sets an inline width percentage; there is no inline width while indeterminate." },
  { name: "children", type: "Snippet<[ProgressState]>", description: "Replaces the fill with your own content, still receiving the state." },
]

export const labelRows: PropRow[] = [
  { name: "children", type: "Snippet<[ProgressState]>", description: "The visible name. It also names the progressbar for screen readers." },
]

export const valueRows: PropRow[] = [
  { name: "children", type: "Snippet<[ProgressValueState]>", description: "Replaces the formatted reading. Without children it renders state.text, like 40%. Hidden from screen readers, which already hear the value." },
]

export const stateRows: PropRow[] = [
  { name: "value", type: "number | null", description: "The value as you passed it, or null while indeterminate. Out-of-range values are kept here but clamped for the fill and aria-valuenow." },
  { name: "percent", type: "number | null", description: "Position between min and max, 0 to 100, clamped. Null while indeterminate." },
  { name: "status", type: '"indeterminate" | "progressing" | "complete"', description: "Whether the amount is unknown, under way, or done." },
  { name: "text", type: "string", description: "ProgressValue only. The formatted reading, empty while indeterminate." },
]
