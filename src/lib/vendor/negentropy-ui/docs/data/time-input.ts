import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const sizeRows: PropRow[] = [
  { name: "sm", type: "string", description: "32px tall, extra-small text." },
  { name: "md", type: "default", description: "36px tall, small text." },
  { name: "lg", type: "string", description: "44px tall, base text." },
]

export const granularityRows: PropRow[] = [
  { name: "granularity", type: '"hour" | "minute" | "second"', default: '"minute"', description: "The smallest unit shown. hour shows the hour alone; second adds seconds." },
  { name: "hourCycle", type: "12 | 24", description: "The clock shown. Defaults to the locale's. The value is always 24-hour." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "string | null", description: 'A time like "14:30", or "14:30:15" with seconds, or null. Bind with bind:value to control.' },
  { name: "defaultValue", type: "string | null", description: "The value it starts with when uncontrolled, and returns to on a form reset." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs once every segment holds something, and again with null when one is emptied. details.cancel() keeps the value." },
  { name: "granularity", type: '"hour" | "minute" | "second"', default: '"minute"', description: "The smallest unit it shows." },
  { name: "hourCycle", type: "12 | 24", description: "A 12 or 24 hour clock. Defaults to the locale's." },
  { name: "min", type: "string", description: 'The earliest time, like "09:00". A time before it is invalid.' },
  { name: "max", type: "string", description: 'The latest time, like "17:30". A time after it is invalid.' },
  { name: "locale", type: "string", description: "The language whose separators and clock it shows. Defaults to the page's." },
  { name: "disabled", type: "boolean", default: "false", description: "Whether it can't be used. A Field or fieldset can disable it too." },
  { name: "readOnly", type: "boolean", default: "false", description: "Whether the value can be seen and submitted but not changed." },
  { name: "required", type: "boolean", default: "false", description: "Whether a time must be entered before its form submits." },
  { name: "name", type: "string", description: "The name the hidden input submits the time under." },
  { name: "form", type: "string", description: "The id of the form it belongs to, when it isn't inside it." },
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Height and text size of the field box." },
  { name: "controller", type: "TimeInputController", description: "Drive it from anywhere via createTimeInputController()." },
  { name: "children", type: "Snippet<[TimeInputState]>", description: "Receives { value, segments, disabled, readOnly, invalid } to render the segments yourself." },
]

export const segmentRows: PropRow[] = [
  { name: "segment", type: "TimeInputSegmentData", description: "The segment it shows, from the root's state.segments. Required." },
  { name: "children", type: "Snippet<[TimeInputSegmentState]>", description: "Content for a literal segment, like an h. Editable segments render an input and ignore it." },
  { name: "class", type: "string", description: "Extra classes merged onto the input, or the span for a literal." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => string | null", description: "The value, or null while empty or partly filled." },
  { name: "setValue(value, options?)", type: "(value, options?) => boolean", description: "Sets the value. Returns false when it isn't a value the input can show, or when canceled." },
  { name: "clear(options?)", type: "(options?) => boolean", description: "Empties every segment." },
  { name: "focus(segment?)", type: "(segment?: string) => void", description: 'Focuses a segment by its unit, like "hour" or "minute", or the first one.' },
]

export const segmentStateRows: PropRow[] = [
  { name: "key", type: "string", description: 'Tells segments apart: the type, or "literal-<n>" for the text between them.' },
  { name: "type", type: "TimeInputSegmentType", description: "hour, minute, second, dayPeriod or literal." },
  { name: "text", type: "string", description: "What it shows: the padded number, or AM and PM in the locale. Empty while it holds nothing." },
  { name: "value", type: "number | null", description: "The number it holds. AM is 0 and PM is 1." },
  { name: "min / max", type: "number", description: "The smallest and largest number it takes, like 23 on a 24-hour clock." },
  { name: "empty", type: "boolean", description: "Whether it holds nothing yet." },
  { name: "editable", type: "boolean", description: "Whether it's a segment you type in, rather than the text between segments." },
  { name: "label", type: "string", description: 'Its name in the locale, like "hour", which names it to assistive technology.' },
  { name: "disabled / readOnly / invalid", type: "boolean", description: "The input's states, beside the segment's own." },
]
