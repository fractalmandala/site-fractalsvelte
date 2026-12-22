import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const triggerToneRows: PropRow[] = [
  { name: "outline", type: "default", description: "Bordered surface — the standard menu button." },
  { name: "solid", type: "string", description: "Filled accent — a primary action that opens a menu." },
  { name: "ghost", type: "string", description: "Quiet — for toolbars and icon-led triggers." },
]

export const triggerSizeRows: PropRow[] = [
  { name: "md", type: "default", description: "36px tall, 14px text." },
  { name: "sm", type: "string", description: "32px tall, 13px text. Menubar triggers use this height automatically." },
]

export const placementRows: PropRow[] = [
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Which side of the trigger it opens on. Flips when there isn't room." },
  { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "How it lines up along that side. start and end follow the reading direction." },
  { name: "sideOffset", type: "number", default: "4", description: "Gap between trigger and menu, in pixels." },
  { name: "alignOffset", type: "number", default: "0", description: "Shift along the trigger, in pixels." },
  { name: "collisionPadding", type: "number", default: "0", description: "Space to keep from the viewport edges." },
]

export const rootRows: PropRow[] = [
  { name: "open", type: "boolean", description: "Whether it's open. Bind with bind:open to control." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Starts open when uncontrolled." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when it wants to open or close. details.reason says why; details.cancel() stops it." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs after the open or close animation finishes." },
  { name: "onAction", type: "(value, details) => unknown", description: "Runs for every plain item, including submenu items. Return a Promise to keep the item pending and the menu open until it settles." },
  { name: "onCheckedChange", type: "(checked, details) => void", description: "Runs when any checkbox item toggles; details.value names it." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when any radio group changes; details.group names it." },
  { name: "onPayloadChange", type: "(payload, details) => void", description: "Runs when the content's payload changes. details.cancel() keeps the previous one." },
  { name: "items", type: "MenuData", description: "The menu as data. Renders the content unless you place a MenuContent of your own, and registers item shortcuts." },
  { name: "itemShortcuts", type: "boolean", default: "true", description: "Whether a data menu runs its items' shortcuts while closed." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap from the last item to the first." },
  { name: "delay", type: "number", default: "100", description: "Milliseconds the pointer rests on a submenu trigger before it opens." },
  { name: "presentation", type: '"auto" | "popover" | "sheet"', default: '"popover"', description: "sheet slides up from the bottom and can be swiped away; auto does that on small touch screens." },
  { name: "modal", type: 'boolean | "pointer"', default: '"pointer"', description: "pointer consumes an outside press while closing; true also locks scroll and makes the page inert; false lets the press through." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape, outside presses, focus leaving and back can close it." },
  { name: "onDismissAttempt", type: "(details) => void", description: "Runs when dismissible refused a deliberate dismissal. Ask to discard changes here." },
  { name: "pendingAnnouncement", type: "string", default: '"Loading"', description: "What screen readers hear once an item has been pending for a second." },
  { name: "controller", type: "MenuController", description: "Open, close and inspect from anywhere via createMenuController()." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element instead of in place." },
]

export const triggerRows: PropRow[] = [
  { name: "tone", type: '"outline" | "solid" | "ghost"', default: '"outline"', description: "Visual style added by the wrapper." },
  { name: "size", type: '"sm" | "md"', default: '"md"', description: "Height and padding added by the wrapper." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops it opening the menu. A native disabled button cannot be focused." },
  { name: "focusableWhenDisabled", type: "boolean", default: "false", description: "Keeps a disabled trigger in the tab order with aria-disabled, so it can host a tooltip." },
  { name: "payload", type: "unknown", description: "Data for the content to render when this trigger opens the menu." },
  { name: "shortcut", type: "string", description: 'A shortcut that opens the menu from anywhere, like "mod+j". Sets aria-keyshortcuts.' },
  { name: "controller", type: "MenuController", description: "Connects a trigger outside the menu, like one per table row." },
]

export const contextTriggerRows: PropRow[] = [
  { name: "disabled", type: "boolean", default: "false", description: "Leaves the browser's own context menu available in this area." },
  { name: "payload", type: "unknown", description: "Data for the content to render when this area opens the menu." },
  { name: "controller", type: "MenuController", description: "Connects an area outside the menu." },
  { name: "tabindex", type: "number", description: "Give the area a tab stop so Shift+F10 and the context-menu key can open it." },
]

export const contentRows: PropRow[] = [
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Which side of the anchor it opens on. Submenus open to the side, mirrored in right-to-left." },
  { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "How it lines up with the anchor along that side." },
  { name: "sideOffset", type: "number", default: "4", description: "Gap between anchor and popup, in pixels." },
  { name: "alignOffset", type: "number", default: "0", description: "Shift along the anchor. Submenus line their first item up with the trigger." },
  { name: "collisionPadding", type: "number", default: "0", description: "Space to keep from the viewport edges." },
  { name: "arrowPadding", type: "number", description: "Space between the arrow and the popup's corners." },
  { name: "anchor", type: "string | Anchor | null", description: "Position against this instead of the trigger: an element, selector, or point." },
  { name: "finalFocus", type: "PopupFocusTarget", default: '"trigger"', description: 'Where focus goes on close. "none" leaves it where the action put it.' },
  { name: "keepMounted", type: "boolean", default: "false", description: "Stays in the page, hidden, while closed, for animation libraries." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element. Submenus stay inside their parent's popup." },
  { name: "children", type: "Snippet<[MenuContentState]>", description: "Receives state, including payload typed by the controller." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "string", description: "Passed to onAction when the item runs." },
  { name: "label", type: "string", description: "The text typeahead matches when the content isn't plain text. Not the accessible name." },
  { name: "disabled", type: "boolean", default: "false", description: "Keeps it focusable but stops it running, as the menu pattern asks." },
  { name: "destructive", type: "boolean", default: "false", description: "Styles it as dangerous. Sets data-destructive." },
  { name: "shortcut", type: "string", description: "Shows ⌘N on Apple platforms and Ctrl+N elsewhere, and sets aria-keyshortcuts." },
  { name: "closeOnSelect", type: "boolean", default: "true", description: "Whether running it closes the menu." },
  { name: "onSelect", type: "(event) => unknown", description: "Runs before onAction. event.preventDefault() keeps the menu open and skips onAction. Return a Promise to stay pending." },
]

export const checkboxItemRows: PropRow[] = [
  { name: "value", type: "string", description: "Required. Identifies the item in onCheckedChange." },
  { name: "checked", type: "boolean", description: "Whether it's checked. Bind with bind:checked to control." },
  { name: "defaultChecked", type: "boolean", default: "false", description: "Starts checked when uncontrolled." },
  { name: "onCheckedChange", type: "(checked, details) => void", description: "Runs when it wants to toggle. details.cancel() stops it." },
  { name: "closeOnSelect", type: "boolean", default: "false", description: "Whether toggling closes the menu." },
  { name: "label", type: "string", description: "The text typeahead matches." },
  { name: "disabled", type: "boolean", default: "false", description: "Focusable but cannot toggle." },
]

export const radioRows: PropRow[] = [
  { name: "value (group)", type: "string | null", description: "The selected value. Bind with bind:value. null selects nothing." },
  { name: "defaultValue", type: "string | null", description: "Selected at first, when uncontrolled." },
  { name: "name", type: "string", description: "Identifies the group in the menu's onValueChange. Defaults to a generated id." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when the selection wants to change. details.cancel() stops it." },
  { name: "value (item)", type: "string", description: "Required. Selected in the group when the item is chosen." },
  { name: "closeOnSelect", type: "boolean", default: "false", description: "Whether choosing the item closes the menu." },
  { name: "disabled", type: "boolean", default: "false", description: "Focusable but cannot be chosen." },
]

export const indicatorIconRows: PropRow[] = [
  { name: "keepMounted", type: "boolean", default: "false", description: "Indicator stays in the page while unchecked, so its space is preserved and both states can be styled." },
  { name: "mirror", type: "boolean", default: "false", description: "Icon flips horizontally in right-to-left text, for arrows and chevrons." },
  { name: "children", type: "Snippet", description: "The check or dot for an indicator; the SVG for an icon. An empty indicator renders a dot." },
]

export const subRows: PropRow[] = [
  { name: "open", type: "boolean", description: "Whether the submenu is open. Bind with bind:open." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Starts open when uncontrolled." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when it wants to open or close. details.cancel() stops it." },
  { name: "delay", type: "number", default: "100", description: "Hover wait for submenus directly inside this one." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap within the submenu." },
  { name: "controller", type: "MenuController", description: "Opens and inspects the submenu. Outside triggers cannot connect to it." },
  { name: "disabled (trigger)", type: "boolean", default: "false", description: "Focusable but cannot open its submenu." },
]

export const groupRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element. These parts take no props of their own." },
  { name: "children", type: "Snippet", description: "Group holds items; GroupLabel names the group and must sit in a Group or RadioGroup." },
  { name: "items (MenuItems)", type: "MenuData", description: "Renders a data menu's items as bare parts, for custom layouts." },
]

export const keyboardRows: PropRow[] = [
  { name: "Enter / Space", type: "trigger", description: "Opens the menu and focuses the first item." },
  { name: "ArrowDown", type: "trigger", description: "Opens the menu and focuses the first item." },
  { name: "ArrowUp", type: "trigger", description: "Opens the menu and focuses the last item." },
  { name: "ArrowDown / ArrowUp", type: "in menu", description: "Move between items, skipping separators and labels. Wrap at both ends unless loop is false." },
  { name: "Home / End", type: "in menu", description: "First or last item." },
  { name: "A letter", type: "in menu", description: "Typeahead: moves to the next item starting with it. Several characters quickly match the whole prefix." },
  { name: "Enter / Space", type: "on item", description: "Runs the item, closes the menu and returns focus to the trigger." },
  { name: "ArrowRight", type: "submenu trigger", description: "Opens the submenu and focuses its first item. Mirrored in right-to-left text." },
  { name: "ArrowLeft / Escape", type: "in submenu", description: "Closes that level only and returns focus to its trigger." },
  { name: "Escape", type: "in menu", description: "Closes the menu and returns focus to the trigger. Leaves it open while an input method is composing." },
  { name: "Tab", type: "in menu", description: "Closes the menu and moves focus on." },
]
