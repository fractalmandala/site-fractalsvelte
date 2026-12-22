import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const orientationRows: PropRow[] = [
  { name: "horizontal", type: "default", description: "Panels sit side by side. The handle is a 1px vertical line with a col-resize cursor; Left/Right move it." },
  { name: "vertical", type: '"vertical"', description: "Panels stack. The handle is a 1px horizontal line with a row-resize cursor; Up/Down move it." },
]

export const sizeRows: PropRow[] = [
  { name: "30", type: "number", description: "A percentage of the space the panels share." },
  { name: '"30%"', type: "string", description: "The same percentage, written with a unit." },
  { name: '"240px"', type: "string", description: "An absolute width or height. Holds as the group resizes and reports the resize reason." },
  { name: '"15rem"', type: "string", description: "An absolute size in rem, resolved against the root font size." },
]

export const stateAttrRows: PropRow[] = [
  { name: "data-orientation", type: "horizontal | vertical", description: "The group's direction, present on the root, every panel and every handle. A handle's own aria-orientation is the other axis." },
  { name: "data-disabled", type: "root, handle", description: "The group or this handle is disabled." },
  { name: "data-dragging", type: "root, handle", description: "On the root while any handle is dragged; on the handle being dragged." },
  { name: "data-hovering", type: "handle", description: "The pointer is over the handle or inside its hit area, which reaches past the line itself." },
  { name: "data-collapsed", type: "panel", description: "A collapsible panel is down at its collapsedSize." },
  { name: "--resizable-panel-size", type: "panel", description: "The panel's share as a percentage, written on every frame of a drag without a render." },
]

export const rootRows: PropRow[] = [
  { name: "layout", type: "number[]", description: "Each panel's size in percent, in panel order, like [25, 75]. Bind with bind:layout to control the group." },
  { name: "defaultLayout", type: "number[]", description: "The layout at first, when uncontrolled. Panels' own defaultSize is what a server renders, so prefer that with server rendering." },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "The direction panels are laid out in." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops every handle: no drags, no keys, and handles leave the tab order." },
  { name: "step", type: "number", default: "1", description: "How far an arrow key moves a handle, in percent." },
  { name: "largeStep", type: "number", default: "10", description: "How far Shift with an arrow key moves a handle, in percent." },
  { name: "autoSaveId", type: "string", description: "Saves the layout when an interaction completes and restores it on the next visit, under this key." },
  { name: "storage", type: "ResizableStorage", default: "localStorage", description: "Where autoSaveId saves: anything with getItem and setItem, like a cookie store a server can read." },
  { name: "controller", type: "ResizableController", description: "Resizes the group from anywhere. Create one with createResizableController()." },
  { name: "onLayoutChange", type: "(layout, details) => void", description: "Runs on every frame of a drag and every key. details.cancel() keeps the layout, and a bound layout stays as it was." },
  { name: "onLayoutCommit", type: "(layout, details) => void", description: "Runs once an interaction that changed the layout ends: the pointer lifts, the key comes up, or a panel collapses. For saving." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every layout change with its reason." },
  { name: "class", type: "string", description: "Merged onto the group; your classes win over the wrapper's." },
]

export const panelRows: PropRow[] = [
  { name: "id", type: "string", description: "Identifies the panel for the controller, aria-controls and saved layouts. It's the element's id. Generated when left out." },
  { name: "defaultSize", type: "ResizableSize", description: "Where the panel starts. Without one, panels share what's left evenly. A server renders this size." },
  { name: "minSize", type: "ResizableSize", default: "0", description: "The smallest the panel gets while open." },
  { name: "maxSize", type: "ResizableSize", default: "100", description: "The largest the panel gets." },
  { name: "collapsible", type: "boolean", default: "false", description: "Lets the panel collapse below its minimum to collapsedSize: by dragging past half way there, with Enter or a double-click on its handle, or through the controller." },
  { name: "collapsedSize", type: "ResizableSize", default: "0", description: "The size a collapsible panel collapses to. At 0, its content leaves the tab order and the accessibility tree." },
  { name: "class", type: "string", description: "Merged onto the panel. The wrapper already sets flex column, padding and clipping." },
]

export const handleRows: PropRow[] = [
  { name: "disabled", type: "boolean", default: "false", description: "Stops this handle: no drags and no keys, and it leaves the tab order. Panels past it keep their sizes." },
  { name: "aria-label", type: "string", description: "Required accessible name, like 'Resize files'. The handle has no text of its own." },
  { name: "children", type: "snippet", description: "Anything inside the handle, such as a <div /> grip. The wrapper styles a direct div child as the grip." },
  { name: "class", type: "string", description: "Merged onto the separator." },
]

export const controllerRows: PropRow[] = [
  { name: "getLayout()", type: "() => number[]", description: "Each panel's size in percent, in order." },
  { name: "setLayout(layout, options?)", type: "(number[], ResizableChangeOptions?) => boolean", description: "Sets every panel at once. Fitted to the panels' bounds and adds up to 100. Returns whether anything changed." },
  { name: "collapse(panel, options?)", type: "(string | number, ResizableChangeOptions?) => boolean", description: "Collapses a collapsible panel, by its id or its index." },
  { name: "expand(panel, options?)", type: "(string | number, ResizableChangeOptions?) => boolean", description: "Expands a collapsed panel to the size it had before, or its minimum." },
  { name: "resize(panel, size, options?)", type: "(string | number, ResizableSize, ResizableChangeOptions?) => boolean", description: "Resizes one panel, like resize('sidebar', '240px'). Its neighbours give or take the difference." },
  { name: "isCollapsed(panel)", type: "(string | number) => boolean", description: "Whether a panel is collapsed." },
]

export const reasonRows: PropRow[] = [
  { name: "drag", type: "PointerEvent", description: "A handle was dragged." },
  { name: "step-key", type: "KeyboardEvent", description: "An arrow, Home or End key stepped a handle." },
  { name: "collapse", type: "MouseEvent | KeyboardEvent", description: "Enter or a double-click collapsed a panel beside the handle, or restored it." },
  { name: "resize", type: "none", description: "The group changed size, so panels with sizes in pixels moved to stay within their bounds." },
  { name: "imperative", type: "none", description: "A controller call, or a property set on a web component." },
  { name: "details.cancel()", type: "() => void", description: "On onLayoutChange only: keeps the current layout." },
]

export const reExportRows: PropRow[] = [
  { name: "createResizableController", type: "() => ResizableController", description: "Creates the controller you pass as the controller prop." },
  { name: "resizableStorageKey", type: "(autoSaveId: string) => string", description: "The key a group saves under, for reading or clearing a saved layout yourself." },
  { name: "ResizableSize", type: "type", description: "number | `${number}%` | `${number}px` | `${number}rem`." },
  { name: "ResizableStorage", type: "type", description: "{ getItem(key): string | null; setItem(key, value): void }." },
  { name: "ResizableOptions / ResizableState", type: "type", description: "The root's props and the state render snippets receive." },
  { name: "ResizablePanelProps / ResizablePanelState", type: "type", description: "The panel's props and state (orientation, size, collapsed, collapsible)." },
  { name: "ResizableHandleProps / ResizableHandleState", type: "type", description: "The handle's props and state (orientation, disabled, dragging, hovering)." },
  { name: "ResizableLayoutChangeDetails / ResizableLayoutCommitDetails / ResizableLayoutChangeReason / ResizableChangeOptions", type: "type", description: "Callback details, reasons and controller write options." },
]
