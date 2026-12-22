import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const orientationRows: PropRow[] = [
  { name: "horizontal", type: "default", description: "A row. Left and Right move between items; panels open below." },
  { name: "vertical", type: "string", description: "A column. Up and Down move between items; panels open at the inline end. Triggers stretch to the bar's width." },
]

export const placementRows: PropRow[] = [
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Which side of the trigger it opens on. Flips when there isn't room." },
  { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "How it lines up with the trigger along that side. start and end follow the reading direction." },
  { name: "sideOffset", type: "number", default: "4", description: "Gap between trigger and panel, in pixels." },
  { name: "alignOffset", type: "number", default: "0", description: "Shift along the trigger, in pixels." },
  { name: "collisionPadding", type: "number", default: "0", description: "Space to keep from the viewport edges." },
  { name: "anchor", type: "string | Anchor | null", description: "Position against another element, selector or point. Anchoring to the whole bar gives one dropdown that stays put while its contents change." },
]

export const rootRows: PropRow[] = [
  { name: "value", type: "string | null", description: "The open item's value. Bind with bind:value to control; null closes every panel." },
  { name: "defaultValue", type: "string | null", description: "The item open at first, when uncontrolled." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when an item wants to open or the open one to close. details.reason says why; details.cancel() stops it." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs after the menu finishes opening or closing. Switching items doesn't count." },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Which arrow keys move between items, and the side panels open on." },
  { name: "openOnHover", type: "boolean", default: "true", description: "Whether resting the pointer on a trigger opens its panel. Pressing always does, so false makes a click-only menu." },
  { name: "delay", type: "number", default: "0", description: "Milliseconds the pointer rests on a trigger before its panel opens. Switching while one is open is immediate." },
  { name: "closeDelay", type: "number", description: "Milliseconds before the open panel closes once the pointer leaves its trigger and the panel." },
  { name: "closeOnSelect", type: "boolean", default: "true", description: "Whether pressing a link closes the menu, like after a route change. A link's own closeOnSelect wins; a press with a modifier key never closes it." },
  { name: "controller", type: "NavigationMenuController", description: "Open, close and focus from anywhere via createNavigationMenuController()." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element instead of in place." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason to the console in development builds." },
]

export const listItemRows: PropRow[] = [
  { name: "value (item)", type: "string", description: "Identifies the item for value and onValueChange. Generated when left out." },
  { name: "class", type: "string", description: "Extra classes merged onto the element. The list takes no props of its own." },
  { name: "children", type: "Snippet<[state]>", description: "The list receives open and orientation; the item receives open." },
]

export const triggerRows: PropRow[] = [
  { name: "disabled", type: "boolean", default: "false", description: "Stops it opening its panel. A native disabled button can't be focused or pressed." },
  { name: "class", type: "string", description: "Extra classes merged onto the button." },
  { name: "children", type: "Snippet<[NavigationMenuTriggerState]>", description: "Receives open and disabled. Put a chevron after the label; the wrapper rotates it while open." },
]

export const contentRows: PropRow[] = [
  { name: "side / align / offsets", type: "placement props", description: "Position the panel when there is no viewport. With one, the viewport's placement wins." },
  { name: "anchor", type: "string | Anchor | null", description: "Position against another element, selector or point instead of the trigger." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Stays in the page, hidden, while closed, so crawlers and the server's HTML have every link. Closed content stays in its item and moves into the viewport when it opens." },
  { name: "hiddenUntilFound", type: "boolean", default: "false", description: 'Closed content stays findable with hidden="until-found", so find in page opens its item. Implies keepMounted.' },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element." },
  { name: "children", type: "Snippet<[NavigationMenuContentState]>", description: "Receives open, motion and orientation." },
]

export const linkRows: PropRow[] = [
  { name: "href", type: "string", description: "Where the link goes. Render your router's link through the render snippet for client-side navigation." },
  { name: "current", type: "boolean", default: "false", description: 'Marks the current page with aria-current="page" and data-current.' },
  { name: "closeOnSelect", type: "boolean", description: "Whether pressing it closes the menu. Overrides the menu's closeOnSelect." },
  { name: "mirror (icon)", type: "boolean", default: "false", description: "Flips the icon horizontally in right-to-left text, for arrows and chevrons." },
  { name: "render", type: "Snippet<[{ props, state }]>", description: "Renders another element or component, like a router link." },
]

export const viewportIndicatorRows: PropRow[] = [
  { name: "side / align / offsets", type: "placement props", description: "Position the shared viewport. The indicator takes no props of its own." },
  { name: "anchor", type: "string | Anchor | null", description: "Position the viewport against another element, selector or point." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the viewport into this element." },
  { name: "children (viewport)", type: "Snippet<[NavigationMenuViewportState]>", description: "Receives open and orientation. The open panel renders inside it." },
]

export const controllerRows: PropRow[] = [
  { name: "getValue()", type: "() => string | null", description: "The open item's value, or null when every panel is closed." },
  { name: "setValue(value, options?)", type: "(value, options?) => boolean", description: "Opens an item's panel, or closes the open one with null. Returns false when canceled." },
  { name: "isOpen()", type: "() => boolean", description: "Whether a panel is open." },
  { name: "close(options?)", type: "(options?) => boolean", description: "Closes the open panel. Returns false when canceled or already closed." },
  { name: "focus(value?)", type: "(value?) => void", description: "Moves focus to an item's trigger: the open one, or the first without a value." },
]

export const keyboardRows: PropRow[] = [
  { name: "Tab / Shift+Tab", type: "closed", description: "Moves through the triggers and top-level links in order, like any links on a page." },
  { name: "Enter / Space", type: "trigger", description: "Opens its panel and leaves focus on the trigger. Space toggles." },
  { name: "Tab", type: "open trigger", description: "Moves into the panel, wherever it renders. Shift+Tab from its first link returns to the trigger." },
  { name: "Tab", type: "last link", description: "Moves on to the next item. Focus leaving the navigation closes it." },
  { name: "ArrowLeft / ArrowRight", type: "top level", description: "Previous or next item in a horizontal menu. Up and Down in a vertical one. Nothing wraps." },
  { name: "ArrowDown", type: "trigger", description: "Opens the panel and moves into it. The inline end in a vertical menu." },
  { name: "ArrowUp / ArrowDown", type: "in panel", description: "Move between the links. Left and Right also work in a horizontal menu." },
  { name: "Home / End", type: "both", description: "First or last item, or first or last link in a panel." },
  { name: "Escape", type: "open", description: "Closes the panel and returns focus to its trigger." },
]
