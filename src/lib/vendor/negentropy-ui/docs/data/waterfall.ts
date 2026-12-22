import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const compositionRows: PropRow[] = [
  { name: "Flat spans", type: "default", description: "No children: one row per span, all at level 1." },
  { name: "Nested spans", type: "children[]", description: "Rows expand and collapse; --waterfall-level indents each header." },
  { name: "Automatic rows", type: "no children", description: "The root renders header, indicator and bar for every span itself." },
  { name: "Header row + axis", type: "optional", description: "Column headers, round-time ticks and marks across every row." },
]

export const rowStateRows: PropRow[] = [
  { name: "data-selected", type: "attribute", description: "The selected span's row and its parts; the bar goes solid accent." },
  { name: "data-expanded", type: "attribute", description: "A span with children that is open; the indicator rotates 90°." },
  { name: "data-branch", type: "attribute", description: "The span has children, so its header reserves no indicator gap." },
  { name: "data-level", type: "1 | 2 | …", description: "Depth from 1; also in --waterfall-level for indentation." },
  { name: "data-outside", type: "attribute", description: "On a mark whose time falls outside the range, so it hides." },
]

export const cssVarRows: PropRow[] = [
  { name: "--waterfall-start", type: "percentage", description: "Where the span starts on the axis; the bar's inset-inline-start." },
  { name: "--waterfall-size", type: "percentage", description: "How much of the axis the span covers; the bar's width. Zero outside the range." },
  { name: "--waterfall-level", type: "number", description: "The span's depth, used to indent its row header." },
  { name: "--waterfall-tick", type: "percentage", description: "Where a tick's time sits on the axis." },
  { name: "--waterfall-mark", type: "percentage", description: "Where a mark's time sits on the axis." },
]

export const rootRows: PropRow[] = [
  { name: "items", type: "WaterfallData", description: "Required. The spans: value, label, start, duration and optional children." },
  { name: "range", type: "[number, number]", description: "The stretch of time the axis shows, in ms. Defaults to earliest start → latest end." },
  { name: "value", type: "string | null", description: "The selected span. Bind with bind:value to control; null selects nothing." },
  { name: "defaultValue", type: "string | null", description: "The span selected at first, when uncontrolled." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when selection wants to change. details.cancel() stops it." },
  { name: "expanded", type: "string[]", description: "The expanded spans' values. Bind with bind:expanded to control." },
  { name: "defaultExpanded", type: "string[]", description: "The spans expanded at first, when uncontrolled." },
  { name: "onExpandedChange", type: "(expanded, details) => void", description: "Runs when spans want to expand or collapse. details.cancel() stops it." },
  { name: "onHighlight", type: "(value, details) => void", description: "Runs when the keyboard moves to a row, with its index among visible rows. Scroll it into view here when virtualizing." },
  { name: "format", type: "NumberFormat", description: "Intl.NumberFormat options for a number of ms, or a function of it. Sets how times read on the axis and to screen readers." },
  { name: "locale", type: "string", description: "Locale for times. Defaults to the page lang, else the browser language once interactive." },
  { name: "getBarLabel", type: "(item, details) => string", description: "What screen readers hear for a bar. Defaults to 'Starts at 120 ms, lasts 340 ms'." },
  { name: "controller", type: "WaterfallController", description: "Drive it from anywhere via createWaterfallController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs state changes with their reason in development." },
]

export const rowRows: PropRow[] = [
  { name: "value", type: "string", description: "Required. The value of the span this row shows." },
  { name: "aria-rowindex", type: "number", description: "Its index plus one, when rendering only the rows in view." },
]

export const rowPartRows: PropRow[] = [
  { name: "children", type: "Snippet<[WaterfallRowState]>", description: "Content. The header names the span and holds the indicator; the bar is the cell on the time axis." },
  { name: "class", type: "string", description: "Extra classes. Row state arrives as data-selected/data-expanded/data-branch/data-level." },
]

export const headerRows: PropRow[] = [
  { name: "children", type: "Snippet", description: "The header row holds column headers; the last one holds the axis and marks." },
  { name: "aria-label", type: "string", description: "Name the timeline column, e.g. 'Timeline'." },
]

export const axisRows: PropRow[] = [
  { name: "maxTicks", type: "number", default: "6", description: "Axis only: the most ticks shown. Ticks fall on round times, so it may show fewer." },
  { name: "time", type: "number", description: "Tick and mark: the moment it marks, in milliseconds. Required." },
  { name: "children", type: "Snippet<[WaterfallAxisState]>", description: "Axis only: receives ticks to render your own WaterfallTick elements." },
]

export const helperRows: PropRow[] = [
  { name: "visibleWaterfallRows(items, expanded)", type: "(WaterfallData, string[]) => WaterfallDataRow[]", description: "Flattens the open spans in order. Each row has item, parent, level and index." },
  { name: "createWaterfallController()", type: "() => WaterfallController", description: "getValue/setValue, getExpanded/setExpanded, expand/collapse/toggle, expandAll/collapseAll, reveal(value), focus(value?)." },
]
