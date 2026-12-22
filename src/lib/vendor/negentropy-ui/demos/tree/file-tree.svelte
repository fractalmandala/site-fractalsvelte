<script lang="ts">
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
</script>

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
</Tree>
