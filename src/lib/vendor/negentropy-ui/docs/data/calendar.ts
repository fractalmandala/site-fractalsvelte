import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const navToneRows: PropRow[] = [
  { name: "ghost", type: "default", description: "Quiet icon button that tints on hover." },
  { name: "outline", type: "string", description: "Bordered icon button." },
  { name: "solid", type: "string", description: "Filled accent icon button." },
]

export const modeRows: PropRow[] = [
  { name: "single", type: "default", description: "One ISO date, or null. deselectable lets a second press clear it." },
  { name: "multiple", type: "string", description: "A sorted array of ISO dates; each press toggles one." },
  { name: "range", type: "string", description: "[start, end] or null, previewed while the end is picked." },
]

export const rootRows: PropRow[] = [
  { name: "mode", type: '"single" | "multiple" | "range"', default: '"single"', description: "How many dates it selects." },
  { name: "value", type: "CalendarValue", description: "An ISO date, a sorted list, or [start, end]. Bind with bind:value to control." },
  { name: "defaultValue", type: "CalendarValue", description: "The value it starts with when uncontrolled." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs on a press or a controller write. details.cancel() keeps the value." },
  { name: "month", type: "ISOMonth", description: 'The first month shown, like "2026-10". Bind with bind:month to control.' },
  { name: "defaultMonth", type: "string", description: "The first month shown when uncontrolled. Defaults to the selected date's month, else today's." },
  { name: "onMonthChange", type: "(month, details) => void", description: "Runs when the months shown want to change." },
  { name: "min", type: "string", description: "The earliest selectable date. Keys and Previous stop there." },
  { name: "max", type: "string", description: "The latest selectable date." },
  { name: "unavailable", type: "DateMatchers", description: "ISO dates, { from, to }, { weekday: [0, 6] }, { before }, { after }, a predicate, or an array. These stay focusable." },
  { name: "disabled", type: "boolean", default: "false", description: "Nothing can be picked or focused." },
  { name: "readOnly", type: "boolean", default: "false", description: "Dates can be focused and months turned, but the value never changes." },
  { name: "deselectable", type: "boolean", default: "false", description: "A second press on the selected date clears it, in single mode." },
  { name: "months", type: "number", default: "1", description: "How many months show side by side, each in its own grid." },
  { name: "pageBy", type: '"month" | "page"', default: '"month"', description: "Whether navigation turns one month or all the months shown." },
  { name: "locale", type: "string", description: "Language of the names and labels. Defaults to the page's lang, then the browser's." },
  { name: "weekStartsOn", type: "number", description: "First day of the week, 0 for Sunday. Defaults to the locale's." },
  { name: "weekdayFormat", type: '"long" | "short" | "narrow"', default: '"short"', description: "How weekday headers are written." },
  { name: "monthFormat", type: '"long" | "short" | "narrow"', default: '"long"', description: "How month names are written in the heading and month select." },
  { name: "fixedWeeks", type: "boolean", default: "false", description: "Every month shows six weeks, so the height never changes." },
  { name: "showOutsideDays", type: "boolean", default: "true", description: "Whether the neighbouring months' days show at the edges." },
  { name: "today", type: "string", description: "Pins today's date for aria-current and the starting month. Read on the client otherwise." },
  { name: "timeZone", type: "string", description: 'The zone that decides what day today is, like "America/New_York".' },
  { name: "minDays", type: "number", description: "The fewest days a range can span, counting both ends." },
  { name: "maxDays", type: "number", description: "The most days a range can span, counting both ends." },
  { name: "allowUnavailable", type: "boolean", default: "false", description: "Whether a range may hold unavailable dates between its ends." },
  { name: "onFocusedChange", type: "(date, details) => void", description: "Runs before focus moves to another day. Canceling keeps focus." },
  { name: "onAnchorChange", type: "(anchor, details) => void", description: "Runs when a range starts, ends, or Escape drops it (null)." },
  { name: "controller", type: "CalendarController", description: "Drive it from anywhere via createCalendarController()." },
]

export const prevNextRows: PropRow[] = [
  { name: "tone", type: '"ghost" | "outline" | "solid"', default: '"ghost"', description: "Visual style of the month button." },
  { name: "aria-label", type: "string", description: 'Defaults to "Previous month" / "Next month". Pass it to name them in another language.' },
  { name: "children", type: "Snippet", description: "The icon. Without it the part renders ‹ or ›." },
]

export const headingRows: PropRow[] = [
  { name: "children", type: "Snippet<[CalendarHeadingState]>", description: "Receives { month, label }. Without it the part renders the label, like October 2026." },
  { name: "class", type: "string", description: "Extra classes merged onto the h2." },
]

export const selectsRows: PropRow[] = [
  { name: "aria-label", type: "string", description: "Accessible name for the native select." },
  { name: "children", type: "Snippet<[CalendarSelectState]>", description: "Receives { value, options, disabled } to render your own options." },
]

export const gridRows: PropRow[] = [
  { name: "offset", type: "number", default: "0", description: "Which of the months shown it is, from 0." },
  { name: "children", type: "Snippet<[CalendarGridState]>", description: "Receives { month, label, weekdays, weeks } to write the table yourself. Keep cells marked hidden empty." },
]

export const weekdaysWeeksRows: PropRow[] = [
  { name: "children", type: "Snippet<[number]> / Snippet<[CalendarGridCell]>", description: "Weekdays receives each column index; Weeks receives each cell, whose date you pass to CalendarDay." },
  { name: "class", type: "string", description: "Merged onto the thead / tbody element." },
]

export const weekdayRows: PropRow[] = [
  { name: "index", type: "number", description: "The column, from 0. Required." },
  { name: "children", type: "Snippet<[CalendarWeekdayState]>", description: "Receives { weekday, label, name }. Without it the part renders the label." },
]

export const dayRows: PropRow[] = [
  { name: "value", type: "string", description: "Its ISO date, usually cell.date. Required." },
  { name: "offset", type: "number", default: "0", description: "The offset of the grid it is in. Taken from the grid context otherwise." },
  { name: "children", type: "Snippet<[CalendarDayState]>", description: "Receives { date, label, selected, today, outside, disabled, unavailable, rangeStart, rangeEnd, inRange }." },
]
