import type { PropRow } from "#lib/docs/negentropy-kit/index.js"

export const modeRows: PropRow[] = [
  { name: "single", type: "default", description: "One item is selected; value is a string or null. A tree of links usually wants mode='none' instead." },
  { name: "multiple", type: '"multiple"', description: "value is a string[]. Shift+Up/Down extends the selection and Cmd/Ctrl+A selects the visible items." },
  { name: "none", type: '"none"', description: "Nothing is selected; items are pressed for their action or link. aria-selected is left off." },
]

export const checkStrategyRows: PropRow[] = [
  { name: "leaf", type: "default", description: "checked lists the checked leaves." },
  { name: "trunk", type: '"trunk"', description: "checked lists the outermost fully checked items, so a whole branch is one value." },
  { name: "branch", type: '"branch"', description: "checked lists every fully checked item, branches included." },
  { name: "independent", type: '"independent"', description: "Each item on its own, with no cascading to children or parents." },
]

export const activationRows: PropRow[] = [
  { name: "manual", type: "default", description: "Moving focus does not select; Enter, Space or a press does." },
  { name: "automatic", type: '"automatic"', description: "The focused item is selected as the arrow keys move, with one item selectable." },
]

export const stateAttrRows: PropRow[] = [
  { name: "data-level", type: "item, label, indicator", description: "The item's depth, from 1 at the top level. Also in --tree-level." },
  { name: "data-branch", type: "item, label, indicator", description: "The item has children, or branch is set." },
  { name: "data-expanded", type: "item, label, indicator", description: "A branch is expanded. The wrapper turns the indicator a quarter turn." },
  { name: "data-selected", type: "item, label", description: "The item's value is in the tree's value. Separate from checked." },
  { name: "data-current", type: "item, label", description: "The item for the current page, from current. Gets aria-current='page' and the tab stop first." },
  { name: "data-checked / data-unchecked / data-indeterminate", type: "item, checkbox", description: "The item's tri-state checkbox, with checkable." },
  { name: "data-disabled", type: "root, item, label, indicator, checkbox", description: "The item, or the whole tree, is disabled." },
  { name: "data-loading / data-failed", type: "item, label, indicator", description: "loadChildren is running, or its last run rejected." },
  { name: "data-pending", type: "item, label, indicator", description: "The item's onAction promise hasn't settled." },
  { name: "data-open / data-closed", type: "group", description: "The group's branch is expanded, or collapsed (including while it animates out)." },
  { name: "--tree-level", type: "item", description: "The item's depth, for indenting a flat tree." },
  { name: "--tree-group-height", type: "group", description: "The group's content height in pixels while it animates, auto once expanded and 0px while collapsed." },
]

export const rootRows: PropRow[] = [
  { name: "items", type: "TreeItemData[]", description: "The hierarchy as data. Renders the rows when the tree has no children of its own, and gives the tree its whole shape even where rows aren't rendered." },
  { name: "paths", type: "readonly string[]", description: "Items from file paths. Each folder becomes a branch, folders first; a path ending in '/' is an empty folder." },
  { name: "mode", type: '"none" | "single" | "multiple"', default: '"single"', description: "How many items can be selected. Checkboxes are separate, with checkable." },
  { name: "value", type: "TreeValue<Mode>", description: "The selection: a string or null, or a string[] with mode='multiple'. Bind with bind:value." },
  { name: "defaultValue", type: "TreeValue<Mode>", description: "The value selected at first, when uncontrolled." },
  { name: "activation", type: '"automatic" | "manual"', default: '"manual"', description: "Whether moving focus selects, with one item selectable." },
  { name: "expanded", type: "string[]", description: "The expanded branches' values. Bind with bind:expanded." },
  { name: "defaultExpanded", type: "string[]", description: "The branches expanded at first. The ancestors of current are added." },
  { name: "expandOnPress", type: "boolean", default: "true", description: "Whether pressing a branch's row expands or collapses it. Its indicator always does." },
  { name: "checkable", type: "boolean", default: "false", description: "Gives every item a tri-state checkbox, kept apart from the selection. Space checks the focused item." },
  { name: "checked", type: "string[]", description: "The checked items, as checkStrategy reports them. Bind with bind:checked." },
  { name: "defaultChecked", type: "string[]", description: "The items checked at first. A branch stands for everything in it." },
  { name: "checkStrategy", type: '"leaf" | "trunk" | "branch" | "independent"', default: '"leaf"', description: "Which items the checked value lists." },
  { name: "onAction", type: "(value, details) => unknown", description: "Runs when an item is pressed or Enter is pressed on it, apart from selecting it. Return a promise to mark the item pending until it settles." },
  { name: "pendingAnnouncement", type: "string", default: '"Loading"', description: "What screen readers hear once an action has been pending for a second. An empty string says nothing." },
  { name: "loadChildren", type: "(value, { signal }) => void | Promise<unknown>", description: "Loads a branch's children the first time it expands while it has none. A rejection marks it data-failed and the next expand tries again." },
  { name: "current", type: "string | null", description: "The item for the current page. It gets aria-current='page', takes the tab stop first, and its ancestors expand." },
  { name: "onHighlight", type: "(value, details) => void", description: "Runs when the keyboard moves focus to an item, with its row among the items that show, from 0." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables every item. A disabled fieldset around the tree does the same." },
  { name: "focusableWhenDisabled", type: "boolean", default: "true", description: "Whether disabled items take focus, so a screen reader still finds them." },
  { name: "keepMounted", type: "boolean", default: "false", description: "Whether collapsed branches keep their groups in the page, hidden." },
  { name: "hiddenUntilFound", type: "boolean", default: "false", description: "Keeps collapsed groups as hidden='until-found', so find in page can match their text and expand them." },
  { name: "announcement", type: "(change: TreeAnnouncement) => string | null | undefined", description: "What screen readers hear when a branch expands, collapses, starts loading or fails to load. Return null for nothing." },
  { name: "controller", type: "TreeController", description: "Drives the tree from anywhere. Create one with createTreeController()." },
  { name: "onValueChange", type: "(value, details) => void", description: "Runs when the selection wants to change. details.cancel() stops it, and a bound value stays as it was." },
  { name: "onExpandedChange", type: "(expanded, details) => void", description: "Runs when branches want to expand or collapse. details.cancel() stops it." },
  { name: "onCheckedChange", type: "(checked, details) => void", description: "Runs when checkboxes want to change. details.cancel() stops it." },
  { name: "debug", type: "boolean", default: "false", description: "Logs every state change with its reason." },
  { name: "class", type: "string", description: "Merged onto the tree; your classes win over the wrapper's." },
]

export const itemRows: PropRow[] = [
  { name: "value", type: "string", description: "Identifies the item, unique in the tree. Required. Passed to onAction and listed by value, expanded and checked." },
  { name: "branch", type: "boolean", description: "Whether it's a branch. Set automatically when it has a TreeGroup; set it yourself for a branch whose children load later." },
  { name: "disabled", type: "boolean", default: "false", description: "Stops it from being selected, checked, expanded or run. It stays focusable unless focusableWhenDisabled is false." },
  { name: "label", type: "string", description: "The text typeahead matches, when its label isn't plain text." },
]

export const groupRows: PropRow[] = [
  { name: "keepMounted", type: "boolean", description: "Whether the group stays in the page, hidden, while collapsed. Overrides the tree's." },
  { name: "hiddenUntilFound", type: "boolean", description: "Whether the group stays findable with hidden='until-found' while collapsed. Overrides the tree's." },
]

export const partRows: PropRow[] = [
  { name: "children", type: "Snippet<[TreeItemState]>", description: "The label's text, the indicator's icon, or nothing for the checkbox, which draws its own mark. The snippet receives the item's state." },
  { name: "render", type: "Snippet", description: "Swaps the element. Render the label as an <a> to make the item a link; a link inside an item leaves the tab order to the item." },
  { name: "class", type: "string", description: "Merged onto the part. The label carries the row's indentation, height and state colours." },
]

export const treeItemsRows: PropRow[] = [
  { name: "items", type: "TreeItemData[]", description: "The rows to render, recursively. Required." },
  { name: "checkable", type: "boolean", default: "false", description: "Negentropy addition: render a checkbox in every row. The tree passes its own checkable when it renders the data itself." },
]

export const itemDataRows: PropRow[] = [
  { name: "value", type: "string", description: "Identifies the item. Unique in the tree." },
  { name: "label", type: "string", description: "What it shows, and what typeahead matches." },
  { name: "children", type: "TreeItemData[]", description: "Its children. Leave it out for a leaf. An empty array is a branch with no children, or one whose children load when it opens." },
  { name: "disabled", type: "boolean", description: "Whether it can't be selected, checked or activated. It can still take focus." },
  { name: "href", type: "string", description: "Makes the item a link to this address." },
]

export const controllerRows: PropRow[] = [
  { name: "getExpanded() / setExpanded(values, options?)", type: "() => string[] / (string[], options?) => boolean", description: "Read or replace the expanded branches." },
  { name: "isExpanded(value) / expand(value) / collapse(value) / toggle(value)", type: "(string) => boolean", description: "Inspect or change one branch. expand loads its children first with loadChildren when it has none." },
  { name: "expandAll() / collapseAll()", type: "(options?) => boolean", description: "Open or close every branch, including ones that render inside another later." },
  { name: "getValue() / setValue(value, options?)", type: "() => string | string[] | null", description: "Read or replace the selection." },
  { name: "getChecked() / setChecked(values, options?)", type: "() => string[]", description: "Read or replace the checked value, as checkStrategy reports it." },
  { name: "checkedState(value)", type: "(string) => TreeCheckedState", description: "true, false or 'indeterminate' for one item's checkbox." },
  { name: "reveal(value)", type: "(string) => void", description: "Expands an item's ancestors, scrolls it into view and focuses it." },
  { name: "focus(value?)", type: "(string?) => void", description: "Focuses an item, or the item with the tab stop." },
]

export const reExportRows: PropRow[] = [
  { name: "createTreeController", type: "() => TreeController", description: "Creates the controller you pass as the controller prop." },
  { name: "treeFromPaths", type: "(paths: readonly string[]) => TreeItemData[]", description: "The same data the paths prop builds, for rendering the rows yourself." },
  { name: "visibleTreeRows", type: "(items, expanded) => TreeRow[]", description: "The rows that show, with item, parent, level and index, for a flat or virtualized list." },
  { name: "treeCheckedStates", type: "(tree, value, strategy?) => (key) => TreeCheckedState", description: "Every node's checkbox state from one pass over the tree." },
  { name: "toggleTreeChecked", type: "(tree, value, key, options?) => string[]", description: "The checked value after one node's checkbox is pressed." },
  { name: "TreeMode / TreeValue / TreeCheckStrategy / TreeCheckedState", type: "type", description: "The selection mode, its value type, the check strategy and a checkbox's state." },
  { name: "TreeOptions / TreeState / TreeItemProps / TreeItemState / TreeGroupProps / TreeGroupState / TreeItemPartProps", type: "type", description: "Props and state for the root and each part." },
  { name: "TreeItemData / TreeRow / TreeCollection / TreeCollectionNode", type: "type", description: "The data shapes and the collection the tree builds from them." },
  { name: "TreeActionDetails / TreeAnnouncement / ListHighlightDetails / TreeChangeOptions", type: "type", description: "Callback payloads and controller write options." },
  { name: "TreeValueChangeReason / TreeExpandedChangeReason / TreeCheckedChangeReason", type: "type", description: "Why a value, expansion or check changed: item-press, trigger-press, list-navigation, find-in-page or imperative." },
]
