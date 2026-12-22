<script lang="ts">
  import { ChevronRight, LoaderCircle, RotateCw } from "@lucide/svelte"
  import {
    Tree,
    TreeItem,
    TreeGroup,
    TreeItemLabel,
    TreeItemIndicator,
    type TreeAnnouncement,
  } from "@fractaldesign/negentropy-ui/tree"

  type Node = { value: string; label: string; branch?: boolean }

  const top: Node[] = [
    { value: "users", label: "users", branch: true },
    { value: "orders", label: "orders", branch: true },
    { value: "archive", label: "archive", branch: true },
  ]

  let loaded = $state<Record<string, Node[]>>({})
  let archiveAsked = false

  async function loadChildren(value: string, { signal }: { signal: AbortSignal }) {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, 800)
      signal.addEventListener("abort", () => {
        clearTimeout(timer)
        reject(signal.reason)
      })
    })
    if (value === "archive" && !archiveAsked) {
      archiveAsked = true
      throw new Error("Network error")
    }
    loaded[value] = Array.from({ length: 3 }, (_, index) => ({
      value: value + "/" + (index + 1),
      label: value.slice(0, -1) + "_" + (index + 1) + ".json",
    }))
  }

  const announcement = ({ type, label }: TreeAnnouncement) =>
    ({
      expanded: "Expanded",
      collapsed: "Collapsed",
      loading: "Loading " + label,
      "load-failed": label + " didn't load. Try again.",
    })[type]
</script>

{#snippet rows(nodes: Node[])}
  {#each nodes as item (item.value)}
    <TreeItem value={item.value} branch={item.branch}>
      <TreeItemLabel>
        {#if item.branch}
          <TreeItemIndicator>
            {#snippet children(state)}
              {#if state.loading}
                <LoaderCircle aria-hidden="true" class="animate-spin" />
              {:else if state.failed}
                <RotateCw aria-hidden="true" />
              {:else}
                <ChevronRight aria-hidden="true" />
              {/if}
            {/snippet}
          </TreeItemIndicator>
        {/if}
        <span>{item.label}</span>
      </TreeItemLabel>
      {#if loaded[item.value]}
        <TreeGroup>{@render rows(loaded[item.value])}</TreeGroup>
      {/if}
    </TreeItem>
  {/each}
{/snippet}

<Tree aria-label="Database" {loadChildren} {announcement}>
  {@render rows(top)}
</Tree>
