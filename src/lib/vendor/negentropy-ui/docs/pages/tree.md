<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import TreeFileTree from "../../demos/tree/file-tree.svelte"
  import treeFileTreeRaw from "../../demos/tree/file-tree.svelte?raw"
  import TreeItemsAsData from "../../demos/tree/items-as-data.svelte"
  import treeItemsAsDataRaw from "../../demos/tree/items-as-data.svelte?raw"
  import TreeCheckable from "../../demos/tree/checkable.svelte"
  import treeCheckableRaw from "../../demos/tree/checkable.svelte?raw"
  import TreeMultipleSelection from "../../demos/tree/multiple-selection.svelte"
  import treeMultipleSelectionRaw from "../../demos/tree/multiple-selection.svelte?raw"
  import TreeFilePathsAndActions from "../../demos/tree/file-paths-and-actions.svelte"
  import treeFilePathsAndActionsRaw from "../../demos/tree/file-paths-and-actions.svelte?raw"
  import TreeControllerDemo from "../../demos/tree/controller.svelte"
  import treeControllerRaw from "../../demos/tree/controller.svelte?raw"
  import TreeLoadingChildren from "../../demos/tree/loading-children.svelte"
  import treeLoadingChildrenRaw from "../../demos/tree/loading-children.svelte?raw"
  import TreeDisabled from "../../demos/tree/disabled.svelte"
  import treeDisabledRaw from "../../demos/tree/disabled.svelte?raw"
  import {
    modeRows,
    checkStrategyRows,
    activationRows,
    stateAttrRows,
    rootRows,
    itemRows,
    groupRows,
    partRows,
    treeItemsRows,
    itemDataRows,
    controllerRows,
    reExportRows,
  } from "../data/tree"

  const installCode = `import {
  Tree,
  TreeItem,
  TreeGroup,
  TreeItemLabel,
  TreeItemIndicator,
} from "@fractaldesign/negentropy-ui/tree"`

  const usageCode = `<script lang="ts">
  import { ChevronRight, File, Folder } from "@lucide/svelte"
  import {
    Tree,
    TreeItem,
    TreeGroup,
    TreeItemLabel,
    TreeItemIndicator,
    type TreeItemData,
  } from "@fractaldesign/negentropy-ui/tree"

  const files: TreeItemData[] = [
    { value: "app", label: "app", children: [
      { value: "app/layout.svelte", label: "layout.svelte" },
      { value: "app/page.svelte", label: "page.svelte" },
      { value: "app/settings", label: "settings", children: [
        { value: "app/settings/page.svelte", label: "page.svelte" },
      ] },
    ] },
    { value: "components", label: "components", children: [
      { value: "components/button.svelte", label: "button.svelte" },
      { value: "components/tree.svelte", label: "tree.svelte" },
    ] },
    { value: "package.json", label: "package.json" },
    { value: "README.md", label: "README.md" },
  ]
<\/script>

{#snippet rows(nodes: TreeItemData[])}
  {#each nodes as item (item.value)}
    <TreeItem value={item.value}>
      <TreeItemLabel>
        {#if item.children}
          <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
          <Folder aria-hidden="true" />
        {:else}
          <File aria-hidden="true" />
        {/if}
        <span>{item.label}</span>
      </TreeItemLabel>
      {#if item.children}
        <TreeGroup>{@render rows(item.children)}</TreeGroup>
      {/if}
    </TreeItem>
  {/each}
{/snippet}

<Tree aria-label="Files" items={files} defaultExpanded={["app"]} defaultValue="app/page.svelte">
  {@render rows(files)}
</Tree>`
</script>

<DemoShow
  title="File tree"
  description="Click a branch or its chevron to open it. Focus the tree and use the arrow keys; Right expands, Left collapses, and typing jumps to a label."
  source={treeFileTreeRaw}
  component={TreeFileTree}
/>

<Section id="installation" title="Installation">

Tree is part of Negentropy UI and wraps `@ui-sdk/svelte/tree`. Install and
import the parts from the npm package:

<CodeBlock code={installCode} lang="ts" />

The underlying behavior comes from `@ui-sdk/core`, installed alongside
`@ui-sdk/svelte`.

</Section>

<Section id="usage" title="Usage">

An item's text goes in `TreeItemLabel` and its children in `TreeGroup`, which
makes it a branch. Pass `items` as well, so keyboard navigation, item counts
and controllers know the whole hierarchy even where rows aren't rendered. With
no children of its own, the tree renders the rows from the data for you.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Items as data"
  description="With no children of its own, the tree renders rows from items: chevrons on branches, indentation from each item's depth, and a disabled leaf."
  source={treeItemsAsDataRaw}
  component={TreeItemsAsData}
/>

<DemoShow
  title="Checkable"
  description="checkable gives every item a tri-state checkbox, kept apart from the selection. Checking a branch checks everything in it; a branch shows mixed while only some of it is checked. checkStrategy='trunk' reports the outermost fully checked items."
  source={treeCheckableRaw}
  component={TreeCheckable}
/>

<DemoShow
  title="Multiple selection"
  description="mode='multiple' selects a list. Shift with Up/Down extends it, Cmd/Ctrl+A selects the visible items, and turning expandOnPress off keeps a press from toggling the branch."
  source={treeMultipleSelectionRaw}
  component={TreeMultipleSelection}
/>

<DemoShow
  title="File paths and actions"
  description="paths turns file paths into a tree, folders first. activation='automatic' selects as the arrows move, and onAction returns a promise so the row shows a spinner until it settles."
  source={treeFilePathsAndActionsRaw}
  component={TreeFilePathsAndActions}
/>

<DemoShow
  title="Controller"
  description="createTreeController() drives the tree from anywhere: expand or collapse everything, or select an item and reveal it, which opens its ancestors and focuses it."
  source={treeControllerRaw}
  component={TreeControllerDemo}
/>

<DemoShow
  title="Loading children"
  description="loadChildren fills a branch the first time it opens. The indicator spins while it loads and turns to a retry mark when it fails; archive fails once, then loads. Expanding again while loading cancels through the signal."
  source={treeLoadingChildrenRaw}
  component={TreeLoadingChildren}
/>

<DemoShow
  title="Disabled"
  description="disabled stops every item from being selected, checked, expanded or run. Items stay focusable so a screen reader still finds them, unless focusableWhenDisabled is false."
  source={treeDisabledRaw}
  component={TreeDisabled}
/>

</Section>

<Section id="variants" title="Variants">

Tree has no visual variants — its shapes come from selection mode, check
strategy and item state. Rows are painted through `TreeItemLabel`, which
carries its item's state attributes; focus stays on the item, so the wrapper
rings the label inside a focused item. Indentation comes from
`--tree-level`.

<PropsTable caption="Selection mode" rows={modeRows} />

<PropsTable caption="Check strategy" rows={checkStrategyRows} />

<PropsTable caption="Activation" rows={activationRows} />

<PropsTable caption="State attributes" rows={stateAttrRows} />

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Tree (root)" rows={rootRows} />

<PropsTable caption="TreeItem" rows={itemRows} />

<PropsTable caption="TreeGroup" rows={groupRows} />

<PropsTable caption="TreeItemLabel, TreeItemIndicator, TreeItemCheckbox" rows={partRows} />

<PropsTable caption="TreeItems" rows={treeItemsRows} />

<PropsTable caption="TreeItemData" rows={itemDataRows} />

<PropsTable caption="TreeController" rows={controllerRows} />

<PropsTable caption="Re-exports from @fractaldesign/negentropy-ui/tree" rows={reExportRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- Follows the WAI-ARIA tree view pattern: `role="tree"` with `role="treeitem"` rows and `role="group"` for a branch's children.
- Each item reports `aria-level`, `aria-posinset` and `aria-setsize`; branches add `aria-expanded`, and a checkable tree adds `aria-checked` with `"mixed"` for a partly checked branch.
- The tree has one tab stop. Tab enters at the current page's item, the selected item, or the first item, then returns to the item focused last. A link inside a label leaves the tab order to its item.
- **Down/Up** focus the next or previous visible item; **Home/End** the first or last.
- **Right** expands a branch, or enters its first child; **Left** collapses a branch, or focuses its parent. In right-to-left text the two swap.
- **Alt+Right** and **Alt+Left** expand or collapse a branch and all its descendants. **\*** expands the sibling branches.
- **Enter** selects and runs the item's action, or follows its link. **Space** checks the item when checkable, otherwise selects it.
- **Shift+Down/Up** extend a multiple selection; **Cmd/Ctrl+A** selects the visible items.
- Typing focuses the next item whose label starts with that text. Set `label` on an item whose visible text isn't plain.
- The indicator and the checkbox are `aria-hidden`: screen readers hear the item's own expanded and checked state instead. Give the tree an `aria-label`.
- A loading or pending item reports `aria-busy`. `announcement` and `pendingAnnouncement` put expanding, collapsing, loading and failure into words; expanding and collapsing are announced on Apple platforms only, where VoiceOver doesn't read the change.
- Disabled items stay focusable by default so they can be discovered, but cannot be selected, checked, expanded or run.
- `hiddenUntilFound` keeps collapsed groups findable, so the browser's find in page can match their text and expand them.

</Section>
