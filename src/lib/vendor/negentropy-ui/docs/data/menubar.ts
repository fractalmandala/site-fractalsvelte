import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const orientationRows: PropRow[] = [
  { name: "horizontal", type: "default", description: "A row. Left and Right move between menus; menus open below their trigger." },
  { name: "vertical", type: "string", description: "A column. Up and Down move between menus; menus open to the side. The bar stretches its triggers to a common width." },
]

export const modalRows: PropRow[] = [
  { name: '"pointer"', type: "default", description: "An outside press only closes the open menu, and does not reach what it hit." },
  { name: "true", type: "boolean", description: "Also locks scrolling, traps focus and makes the rest of the page inert. The bar itself stays usable so menus can be switched." },
  { name: "false", type: "boolean", description: "Outside presses close the menu and reach what they hit." },
]

export const menubarRows: PropRow[] = [
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Which arrow keys move between menus. A vertical bar opens its menus to the side." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap from the last menu to the first, both between triggers and inside open menus." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops every menu opening. Triggers stay focusable with aria-disabled, so the bar keeps its tab stop." },
  { name: "modal", type: 'boolean | "pointer"', default: '"pointer"', description: "The modal setting given to every menu that doesn't set its own." },
  { name: "controller", type: "MenubarController", description: "Focus, inspect and close the bar from anywhere. Create one with createMenubarController()." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason to the console in development builds." },
  { name: "class", type: "string", description: "Extra classes merged onto the bar element." },
  { name: "children", type: "Snippet<[MenubarState]>", description: "Receives orientation, disabled, open and modal." },
]

export const controllerRows: PropRow[] = [
  { name: "focus()", type: "() => void", description: "Moves focus to the trigger holding the bar's tab stop: the one used last, or the first." },
  { name: "isOpen()", type: "() => boolean", description: "Whether one of its menus is open." },
  { name: "close(options?)", type: "(options?) => boolean", description: "Closes the open menu and its submenus. Returns false when the close was canceled or nothing was open." },
]

export const stateRows: PropRow[] = [
  { name: "orientation", type: "MenubarOrientation", description: "Which arrow keys move between menus." },
  { name: "disabled", type: "boolean", description: "Whether the whole bar is disabled." },
  { name: "open", type: "boolean", description: "Whether one of its menus is open." },
  { name: "modal", type: 'boolean | "pointer"', description: "The modal setting its menus inherit." },
]

export const triggerKeyboardRows: PropRow[] = [
  { name: "ArrowLeft / ArrowRight", type: "horizontal", description: "Previous or next trigger. Reversed in right-to-left text." },
  { name: "ArrowUp / ArrowDown", type: "vertical", description: "Previous or next trigger in a vertical bar." },
  { name: "ArrowDown", type: "horizontal", description: "Opens the menu and focuses its first item." },
  { name: "ArrowUp", type: "horizontal", description: "Opens the menu and focuses its last item." },
  { name: "Enter / Space", type: "both", description: "Opens the menu and focuses its first item. Pressing an open trigger closes it." },
  { name: "Home / End", type: "both", description: "First or last trigger." },
  { name: "A letter", type: "both", description: "Typeahead: moves to the next trigger whose name starts with it." },
  { name: "Tab / Shift+Tab", type: "both", description: "Leaves the bar." },
]

export const menuKeyboardRows: PropRow[] = [
  { name: "ArrowLeft / ArrowRight", type: "horizontal", description: "Previous or next menu, or enter and leave a submenu." },
  { name: "ArrowUp / ArrowDown", type: "items", description: "Previous or next item, skipping separators and labels." },
  { name: "Enter / Space", type: "item", description: "Runs the focused item, closes the menu and returns focus to its trigger." },
  { name: "Home / End", type: "items", description: "First or last item." },
  { name: "Escape", type: "menu", description: "Closes that level and returns focus to its trigger." },
  { name: "Tab", type: "menu", description: "Closes the menu and moves past the bar." },
]
