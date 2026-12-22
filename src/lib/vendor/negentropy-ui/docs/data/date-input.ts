import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", description: "32px tall, extra-small text." },
  { name: "md", type: "default", description: "36px tall, small text." },
  { name: "lg", type: "string", description: "44px tall, base text." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "string | null", description: 'An ISO date like "2026-11-02", or "2026-11-02T14:30" with a time granularity. Bind with bind:value to control.' },
  { name: "defaultValue", type: "string | null", description: "The value it starts with when uncontrolled, and returns to on a form reset." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs once every segment holds something, and again with null when one is emptied. details.cancel() keeps the value." },
  { name: "granularity", type: '"day" | "hour" | "minute" | "second"', default: '"day"', description: "The smallest unit it shows. Anything below day adds the time." },
  { name: "hourCycle", type: "12 | 24", description: "The clock for the time. Defaults to the locale's." },
  { name: "min", type: "string", description: "The earliest value, as an ISO date or date and time. A value before it is invalid." },
  { name: "max", type: "string", description: "The latest value. A date alone takes any time that day." },
  { name: "unavailable", type: "DateMatchers", description: "ISO dates, { from, to }, { weekday: [0, 6] }, { before }, { after }, a predicate, or an array. A value on one is invalid." },
  { name: "locale", type: "string", description: "The language whose order, separators and clock it shows. Defaults to the page's." },
  { name: "disabled", type: "boolean", default: "false", description: "Whether it can't be used. A Field or fieldset can disable it too." },
  { name: "readOnly", type: "boolean", default: "false", description: "Whether the value can be seen and submitted but not changed." },
  { name: "required", type: "boolean", default: "false", description: "Whether a value must be entered before its form submits." },
  { name: "name", type: "string", description: "The name the hidden input submits the ISO value under." },
  { name: "form", type: "string", description: "The id of the form it belongs to, when it isn't inside it." },
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Height and text size of the field box." },
  { name: "controller", type: "DateInputController", description: "Drive it from anywhere via createDateInputController()." },
  { name: "children", type: "Snippet<[DateInputState]>", description: "Receives { value, segments, disabled, readOnly, invalid } to render the segments yourself." },
]

export const segmentRows: PropRow[] = [
  { name: "segment", type: "DateInputSegmentData", description: "The segment it shows, from the root's state.segments. Required." },
  { name: "children", type: "Snippet<[DateInputSegmentState]>", description: "Content for a literal segment, like a dash. Editable segments render an input and ignore it." },
  { name: "class", type: "string", description: "Extra classes merged onto the input, or the span for a literal." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => string | null", description: "The value, or null while empty or partly filled." },
  { name: "setValue(value, options?)", type: "(value, options?) => boolean", description: "Sets the value. Returns false when it isn't a value the input can show, or when canceled." },
  { name: "clear(options?)", type: "(options?) => boolean", description: "Empties every segment." },
  { name: "focus(segment?)", type: "(segment?: string) => void", description: 'Focuses a segment by its unit, like "month" or "year", or the first one.' },
]

export const segmentStateRows: PropRow[] = [
  { name: "key", type: "string", description: 'Tells segments apart: the type, or "literal-<n>" for the text between them.' },
  { name: "type", type: "DateInputSegmentType", description: "The unit, or literal." },
  { name: "text", type: "string", description: "What it shows: the padded number, or AM and PM in the locale. Empty while it holds nothing." },
  { name: "value", type: "number | null", description: "The number it holds. AM is 0 and PM is 1." },
  { name: "min / max", type: "number", description: "The smallest and largest number it takes, like the days in the month." },
  { name: "empty", type: "boolean", description: "Whether it holds nothing yet." },
  { name: "editable", type: "boolean", description: "Whether it's a segment you type in, rather than the text between segments." },
  { name: "label", type: "string", description: 'Its name in the locale, like "month", which names it to assistive technology.' },
  { name: "disabled / readOnly / invalid", type: "boolean", description: "The input's states, beside the segment's own." },
]
