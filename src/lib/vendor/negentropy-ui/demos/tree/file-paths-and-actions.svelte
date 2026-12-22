<script lang="ts">
  import { ChevronRight, LoaderCircle } from "@lucide/svelte"
  import {
    Tree,
    TreeItem,
    TreeGroup,
    TreeItemLabel,
    TreeItemIndicator,
    treeFromPaths,
    type TreeItemData,
  } from "@fractaldesign/negentropy-ui/tree"

  const paths = [
    "src/index.ts",
    "src/lib/format.ts",
    "src/lib/parse.ts",
    "src/routes/home.svelte",
    "src/routes/about.svelte",
    "tests/",
    "package.json",
    "tsconfig.json",
  ]
  const items = treeFromPaths(paths)
  const files = new Set(paths.filter((path) => !path.endsWith("/")))
  let opened = $state("Nothing opened yet")

  async function onAction(value: string) {
    if (!files.has(value)) return
    await new Promise((resolve) => setTimeout(resolve, 600))
    opened = "Opened " + value
  }
</script>

{#snippet rows(nodes: TreeItemData[])}
  {#each nodes as item (item.value)}
    <TreeItem value={item.value}>
      <TreeItemLabel>
        {#snippet children(state)}
          {#if item.children}
            <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
          {/if}
          <span>{item.label}</span>
          {#if state.pending}
            <LoaderCircle aria-hidden="true" class="ms-auto animate-spin" />
          {/if}
        {/snippet}
      </TreeItemLabel>
      {#if item.children}
        <TreeGroup>{@render rows(item.children)}</TreeGroup>
      {/if}
    </TreeItem>
  {/each}
{/snippet}

<div class="w-80 max-w-full space-y-3">
  <p class="font-mono text-xs text-muted">{opened}</p>
  <Tree
    aria-label="Project"
    {paths}
    {onAction}
    activation="automatic"
    defaultExpanded={["src"]}
    defaultValue="src/index.ts"
  >
    {@render rows(items)}
  </Tree>
</div>
