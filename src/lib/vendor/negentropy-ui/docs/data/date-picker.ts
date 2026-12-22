import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const modeRows: PropRow[] = [
  { name: "single", type: "default", description: "One ISO date or null, with one input." },
  { name: "range", type: "string", description: "[start, end] or null, with an input for each end. The value stays null until both ends are valid." },
]

export const presentationRows: PropRow[] = [
  { name: "auto", type: "default", description: "A sheet on small touch screens, a popover elsewhere." },
  { name: "popover", type: "string", description: "Always the anchored popup." },
  { name: "sheet", type: "string", description: "Always the sheet that slides up from the bottom of the screen." },
]

export const closingRows: PropRow[] = [
  { name: "closeOnSelect", type: "boolean", default: "true", description: "Whether picking a date, finishing a range or pressing a preset closes the popup." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape, an outside press, focus leaving, the back gesture or a swipe can close it. The trigger and the controller always can." },
  { name: "onDismissAttempt", type: "({ reason, event }) => void", description: "Runs when dismissible refused a dismissal made on purpose, so you can ask what is missing." },
]

export const rootRows: PropRow[] = [
  { name: "mode", type: '"single" | "range"', default: '"single"', description: "One date, or a range with an input for each end." },
  { name: "value", type: "DatePickerValue", description: "An ISO date, [start, end] in range mode, or null. Bind with bind:value to control." },
  { name: "defaultValue", type: "DatePickerValue", description: "The value it starts with when uncontrolled, and returns to on a form reset." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs on a day press, a typed date committed on Enter or blur, a preset, Clear, a form reset or a controller write. details.cancel() keeps the value." },
  { name: "month", type: "ISOMonth", description: 'The first month shown, like "2026-10". Bind with bind:month to control.' },
  { name: "defaultMonth", type: "string", description: "The first month shown when uncontrolled. Defaults to the selected date's month, else today's." },
  { name: "onMonthChange", type: "(month, details) => void", description: "Runs when the months shown want to change, including when a typed date or a preset turns them." },
  { name: "open", type: "boolean", description: "Whether the popup is open. Bind with bind:open to control." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the popup starts open when uncontrolled." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when the popup wants to open or close. details.reason says why; details.cancel() stops it." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs once the popup has finished opening or closing, after any animation." },
  { name: "closeOnSelect", type: "boolean", default: "true", description: "Whether a pick, a finished range or a preset closes the popup." },
  { name: "presentation", type: '"auto" | "popover" | "sheet"', default: '"auto"', description: "How the popup presents. A sheet slides up from the bottom of the screen." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape, an outside press, focus leaving, the back gesture or a swipe can close it." },
  { name: "onDismissAttempt", type: "({ reason, event }) => void", description: "Runs when dismissible refused an intentional dismissal." },
  { name: "min", type: "string", description: "The earliest date that can be typed or picked." },
  { name: "max", type: "string", description: "The latest date that can be typed or picked." },
  { name: "unavailable", type: "DateMatchers", description: "ISO dates, { from, to }, { weekday: [0, 6] }, { before }, { after }, a predicate, or an array. A preset holding one is disabled." },
  { name: "disabled", type: "boolean", default: "false", description: "Nothing can be typed, opened or picked." },
  { name: "readOnly", type: "boolean", default: "false", description: "The calendar opens and its dates can be read, but the value never changes." },
  { name: "months", type: "number", default: "1", description: "How many months show side by side, each in its own grid." },
  { name: "pageBy", type: '"month" | "page"', default: '"month"', description: "Whether navigation turns one month or all the months shown." },
  { name: "locale", type: "string", description: "Language of the input format, hint, names and labels. Defaults to the page's lang, then the browser's." },
  { name: "weekStartsOn", type: "number", description: "First day of the week, 0 for Sunday. Defaults to the locale's." },
  { name: "weekdayFormat", type: '"long" | "short" | "narrow"', default: '"short"', description: "How weekday headers are written." },
  { name: "monthFormat", type: '"long" | "short" | "narrow"', default: '"long"', description: "How month names are written in the heading and month select." },
  { name: "fixedWeeks", type: "boolean", default: "false", description: "Every month shows six weeks, so the popup never changes height." },
  { name: "showOutsideDays", type: "boolean", default: "true", description: "Whether the neighbouring months' days show at the edges." },
  { name: "today", type: "string", description: "Pins today's date for aria-current and the starting month. Read on the client otherwise." },
  { name: "timeZone", type: "string", description: 'The zone that decides what day today is, like "America/New_York".' },
  { name: "minDays", type: "number", description: "The fewest days a range can span, counting both ends." },
  { name: "maxDays", type: "number", description: "The most days a range can span, counting both ends." },
  { name: "allowUnavailable", type: "boolean", default: "false", description: "Whether a range may hold unavailable dates between its ends, never as an end." },
  { name: "name", type: "string", description: "The name the ISO date submits under. In range mode both ends submit under it unless startName and endName are set." },
  { name: "startName", type: "string", description: "The name a range's start submits under." },
  { name: "endName", type: "string", description: "The name a range's end submits under." },
  { name: "form", type: "string", description: "The id of the form it belongs to, when it sits outside it." },
  { name: "required", type: "boolean", default: "false", description: "Whether a date must be entered before its form submits." },
  { name: "container", type: "PopupContainer", description: "Renders the popup into this element instead of in place. Nested popups stay inside their parent." },
  { name: "controller", type: "DatePickerController", description: "Drive it from anywhere via createDatePickerController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason in development builds." },
]

export const inputRows: PropRow[] = [
  { name: "end", type: "boolean", default: "false", description: "Whether it holds a range's end. The input without it holds the start, or the single date." },
  { name: "aria-label", type: "string", description: "Accessible name when no Field label is connected to it." },
  { name: "class", type: "string", description: "Extra classes merged onto the input." },
]

export const triggerRows: PropRow[] = [
  { name: "aria-label", type: "string", description: 'Defaults to an English label naming the chosen date. Pass it to translate.' },
  { name: "children", type: "Snippet<[DatePickerTriggerState]>", description: "Receives { open, disabled }. Without it the part renders a calendar icon." },
]

export const hintRows: PropRow[] = [
  { name: "children", type: "Snippet<[DatePickerHintState]>", description: "Receives the format letters, like MM/DD/YYYY or TT.MM.JJJJ, and example, December 31 of this year written in that format. Without it the part renders the format letters." },
  { name: "class", type: "string", description: "Extra classes merged onto the span that describes the input." },
]

export const clearRows: PropRow[] = [
  { name: "aria-label", type: "string", description: 'Accessible name, like "Clear date".' },
  { name: "children", type: "Snippet<[DatePickerClearState]>", description: "Receives { empty, disabled }. Without it the part renders an × icon." },
]

export const contentRows: PropRow[] = [
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Which side of the input it opens on. Flips when there is no room." },
  { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "How it lines up along that side. start and end follow the reading direction." },
  { name: "sideOffset", type: "number", default: "0", description: "Gap between the input and the popup, in pixels." },
  { name: "alignOffset", type: "number", default: "0", description: "Shift along the input, in pixels." },
  { name: "collisionPadding", type: "number", default: "0", description: "Space to keep from the viewport edges, in pixels." },
  { name: "arrowPadding", type: "number", default: "0", description: "Space between an arrow and the popup's corners, in pixels." },
  { name: "anchor", type: "string | Anchor | null", description: "Positions against this instead of the trigger: an element, a selector, a point like { x, y }, or anything with getBoundingClientRect()." },
  { name: "container", type: "PopupContainer", description: "Renders the popup into this element instead of in place." },
  { name: "finalFocus", type: "PopupFocusTarget", description: "Where focus goes when it closes while focus is inside it." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Whether it stays in the page, hidden, while closed." },
  { name: "children", type: "Snippet<[DatePickerContentState]>", description: "Receives { open, presentation }. Without it the part renders the header row and a grid for each month." },
]

export const presetRows: PropRow[] = [
  { name: "value", type: "DatePickerValue", description: "The value it selects: an ISO date, or [start, end] in range mode. Required." },
  { name: "children", type: "Snippet<[DatePickerPresetState]>", description: "Receives { selected, disabled }. Its label is what you write between the tags." },
]

export const calendarPartsRows: PropRow[] = [
  { name: "CalendarPrevious / CalendarNext", type: "component", description: "Turn the months. tone is ghost, outline or solid." },
  { name: "CalendarHeading", type: "component", description: "The month name the grid is labelled by." },
  { name: "CalendarMonthSelect / CalendarYearSelect", type: "component", description: "Native selects that jump to a month." },
  { name: "CalendarGrid", type: "component", description: "One month's table. offset picks which of the months shown it is." },
  { name: "CalendarWeekdays / CalendarWeekday", type: "component", description: "The header row and one column header, written from a snippet." },
  { name: "CalendarWeeks / CalendarDay", type: "component", description: "The body rows and one day, whose value is cell.date." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => DatePickerValue", description: "The selected value." },
  { name: "setValue(value, options?)", type: "(value, options?) => boolean", description: "Selects a value. False when canceled, unchanged, disabled, read-only, or holding a date that cannot be picked." },
  { name: "clear(options?)", type: "(options?) => boolean", description: "Selects nothing, as the Clear part does." },
  { name: "getMonth() / setMonth(month, options?)", type: "() => string / (month, options?) => boolean", description: "Reads or sets the first month shown." },
  { name: "previous(options?) / next(options?)", type: "(options?) => boolean", description: "Turns the months, as the navigation parts do." },
  { name: "focus(date?)", type: "(date?) => void", description: "Focuses a date in the open calendar, turning the months to show it, or the date with the tab stop." },
  { name: "isOpen() / setOpen(open, options?)", type: "() => boolean / (open, options?) => boolean", description: "Reads or sets whether the popup is open." },
  { name: "open(options?)", type: "(options?) => Promise", description: "Opens, and resolves once it closes, with why and how. Accepts a signal, and resolves with reason 'unmount' if the picker leaves the page." },
  { name: "close(options?) / toggle(options?)", type: "(options?) => boolean", description: "Closes, or opens when closed and closes when open." },
]
