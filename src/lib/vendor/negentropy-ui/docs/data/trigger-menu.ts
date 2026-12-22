import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const triggerRuleRows: PropRow[] = [
  { name: "char", type: "string", description: 'The text that starts a match: "@", "/", "#", or several characters like "[[".' },
  { name: "boundary", type: '"start" | "word" | "any"', default: '"word"', description: "Where a match may start. start matches only at the beginning of the text, so a leading space escapes a command." },
  { name: "spaces", type: "number | boolean", default: "false", description: "Whether the query may contain spaces, or up to how many words, like @next Wednesday." },
  { name: "pattern", type: "RegExp", description: "Characters a query may contain, tested one at a time." },
  { name: "maxLength", type: "number", description: "The longest query before the match ends." },
  { name: "filter", type: "ListFilter", default: '"contains"', description: "How typing narrows data items. Loaded items are not filtered again." },
  { name: "type", type: "string", default: '"mention"', description: "The kind of token a choice inserts, where the editor takes tokens." },
  { name: "insert", type: "(item, details) => string | TokenInsert", description: "What replaces the trigger and query. Defaults to the trigger, the label and a space." },
]

export const placementRows: PropRow[] = [
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Which side of the caret it opens on. Flips when there isn't room." },
  { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "How it lines up along that side. start and end follow the reading direction." },
  { name: "sideOffset", type: "number", description: "Gap between the line of text and the list, in pixels." },
  { name: "alignOffset", type: "number", description: "Shift along the text, in pixels." },
  { name: "collisionPadding", type: "number", description: "Space to keep from the viewport edges." },
  { name: "anchor", type: "string | Anchor | null", description: "Position against another element, selector or point instead of the caret." },
]

export const rootRows: PropRow[] = [
  { name: "triggers", type: "TriggerDefinition[]", description: "Required. The texts that open the menu and what each one lists." },
  { name: "open", type: "boolean", description: "Whether it's open. Bind with bind:open. It shows only while there is a match." },
  { name: "onOpenChange", type: "(open, details) => void", description: "Runs when it wants to open or close. details.reason says why, details.trigger which trigger, details.cancel() stops it." },
  { name: "onOpenChangeComplete", type: "(open) => void", description: "Runs after the open or close animation finishes." },
  { name: "onQueryChange", type: "(query, details) => void", description: "Runs when the text after the trigger changes. Read-only. details.argument names the argument being typed." },
  { name: "onSelect", type: "(value, details) => void | Promise", description: "Runs when an item with every required argument is chosen. details.preventDefault() skips the default insertion; details.insert() writes something else." },
  { name: "autoHighlight", type: "boolean", default: "true", description: "Whether the first match is highlighted so Enter and Tab choose it. Set false in a single-line input where Enter submits." },
  { name: "loop", type: "boolean", default: "true", description: "Whether arrow keys wrap from the last item to the first." },
  { name: "shortcut", type: "string", default: '"ctrl+space"', description: "Reopens a match dismissed with Escape, with the caret in it." },
  { name: "status", type: "AsyncOptionsStatus", description: "Whether items from outside are loading or failed, for the status and empty parts. Loaders report their own." },
  { name: "pendingAnnouncement", type: "string", description: "What screen readers hear once an onSelect Promise has been pending for a second." },
  { name: "dismissible", type: "boolean", default: "true", description: "Whether Escape, an outside press, focus leaving and back can close it." },
  { name: "onDismissAttempt", type: "(details) => void", description: "Runs when dismissible refused a deliberate dismissal. Ask to discard changes here." },
  { name: "editor", type: "TextEditorAdapter", description: "The editor to read and write, for one without a part of its own. TriggerMenuInput and a surrounding TokenInput set it." },
  { name: "controller", type: "TriggerMenuController", description: "Open, close, insert and read the match from anywhere via createTriggerMenuController()." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element instead of in place." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason to the console in development builds." },
]

export const itemsDataRows: PropRow[] = [
  { name: "value", type: "string", description: "Identifies the item and is what onSelect reports." },
  { name: "label", type: "string", description: "The text shown, matched and inserted." },
  { name: "keywords", type: "string[]", description: 'More words filtering matches, like ["team"] for a plan called Pro.' },
  { name: "disabled", type: "boolean", default: "false", description: "Keeps it from being chosen. The keyboard skips it in a data list." },
  { name: "after", type: '"compose" | "continue" | "submit"', default: '"compose"', description: "compose closes the menu, continue keeps it open for the text typed after it, submit asks the editor to send. Tab never submits." },
  { name: "arguments", type: "TriggerArgument[]", description: "Typed arguments asked for in order once it's chosen, like /model <name>." },
]

export const argumentRows: PropRow[] = [
  { name: "name", type: "string", description: "The name it's reported under in details.arguments." },
  { name: "hint", type: "string", description: "Ghost text at the caret until it's typed. Defaults to <name>." },
  { name: "required", type: "boolean", default: "false", description: "Whether Enter can finish the command without it." },
  { name: "items", type: "TriggerMenuData<string> | loader", description: "Suggestions for it. Without them it's free text and no list shows." },
  { name: "allowCustomValue", type: "boolean", default: "true", description: "Whether text matching no suggestion is accepted." },
]

export const inputRows: PropRow[] = [
  { name: "render", type: "Snippet<[{ props, state }]>", description: "Renders another element, like an input for a single line. The default is a textarea." },
  { name: "name", type: "string", description: "Names the field in a form submission." },
  { name: "class", type: "string", description: "Extra classes merged onto the field." },
  { name: "children", type: "Snippet<[TriggerMenuInputState]>", description: "Receives open and trigger." },
]

export const contentListRows: PropRow[] = [
  { name: "side / align / offsets", type: "placement props", description: "Position the popup. The list itself takes only class and children." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Content stays in the page, hidden, while closed." },
  { name: "container", type: "Element | DocumentFragment | null", description: "Renders the popup into this element." },
  { name: "children (list)", type: "Snippet<[TriggerMenuContentState]>", description: "Without children the list renders the current trigger's items. With them, state.items holds the visible data items." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "string", description: "What onSelect receives when it's chosen." },
  { name: "label", type: "string", description: "The text inserted and matched, when the content isn't plain text." },
  { name: "keywords", type: "string[]", description: "More words filtering matches." },
  { name: "disabled", type: "boolean", default: "false", description: "Cannot be chosen, but can still be highlighted, as the listbox pattern asks." },
  { name: "onSelect", type: "(value, details) => void | Promise", description: "Runs before the menu's onSelect. details.preventDefault() skips the default insertion." },
]

export const utilityRows: PropRow[] = [
  { name: "mirror (icon)", type: "boolean", default: "false", description: "Flips the icon horizontally in right-to-left text, for arrows and chevrons." },
  { name: "children (hint)", type: "Snippet<[TriggerMenuHintState]>", description: "Ghost text at the caret for the arguments still to type. Hidden from screen readers." },
  { name: "children (status)", type: "Snippet<[TriggerMenuStatusState]>", description: "A polite status. By default it says the count and the keys once typing pauses; state gives open, status, loading, count and argument." },
  { name: "children (empty)", type: "Snippet<[TriggerMenuEmptyState]>", description: "Shown while nothing matches. Rendering it keeps the menu open with no matches; state gives loading, empty and query." },
]

export const groupRows: PropRow[] = [
  { name: "class", type: "string", description: "Extra classes merged onto the element. These parts take no props of their own." },
  { name: "children", type: "Snippet", description: "A group holds items; its label names the group. A separator is hidden from screen readers." },
  { name: "items (TriggerMenuItems)", type: "TriggerMenuData", description: "Renders data items as bare parts, for custom layouts." },
]

export const controllerRows: PropRow[] = [
  { name: "open(options?)", type: "(options?) => Promise", description: "Types the trigger at the caret unless a match is already there, and resolves once the menu closes. Never rejects." },
  { name: "setOpen(open, options?)", type: "(open, options?) => boolean", description: "Opens or closes. Opening needs an existing match. Returns false when canceled or already in that state." },
  { name: "close(options?)", type: "(options?) => boolean", description: "Closes without dismissing the match, so typing in it opens it again." },
  { name: "isOpen()", type: "() => boolean", description: "Whether the menu is open." },
  { name: "getQuery()", type: "() => string", description: "The text after the trigger, or after the current argument's start. Empty while closed." },
  { name: "getMatch()", type: "() => TriggerMatch | null", description: "The current match, or null." },
  { name: "insert(content)", type: "(string | Token) => void", description: "Replaces the current match, or inserts at the caret without one." },
  { name: "focus()", type: "() => void", description: "Moves focus to the editor." },
]

export const keyboardRows: PropRow[] = [
  { name: "ArrowDown / ArrowUp", type: "in field", description: "Move the highlight while the list is open. The caret stays where it was." },
  { name: "Enter", type: "in field", description: "Chooses the highlighted item. In a command's arguments, finishes once only optional ones are left." },
  { name: "Tab", type: "in field", description: "Chooses the highlighted item, or accepts an argument and moves to the next. Never submits." },
  { name: "Escape", type: "in field", description: "Closes the list and dismisses the match, so typing on doesn't reopen it." },
  { name: "Control+Space", type: "in field", description: "Reopens a dismissed match with the caret in it. shortcut changes the key." },
  { name: "Backspace", type: "in arguments", description: "Past an argument's start, goes back to the previous argument." },
  { name: "Command+Z / Control+Z", type: "in field", description: "Undoes the insertion and brings back the query." },
]
