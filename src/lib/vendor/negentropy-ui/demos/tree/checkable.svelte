<script lang="ts">
  import { Tree, TreeItems, type TreeItemData } from "@fractaldesign/negentropy-ui/tree"

  const stack: TreeItemData[] = [
    { value: "frontend", label: "Frontend", children: [
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte" },
    ] },
    { value: "backend", label: "Backend", children: [
      { value: "node", label: "Node" },
      { value: "databases", label: "Databases", children: [
        { value: "postgres", label: "Postgres" },
        { value: "sqlite", label: "SQLite" },
      ] },
    ] },
  ]

  let checked = $state(["react", "postgres"])
</script>

<div class="w-80 max-w-full space-y-3">
  <p class="font-mono text-xs text-muted">{checked.join(", ") || "nothing"}</p>
  <Tree
    aria-label="Stack"
    items={stack}
    checkable
    mode="none"
    checkStrategy="trunk"
    bind:checked
    defaultExpanded={["frontend", "backend", "databases"]}
  >
    <TreeItems items={stack} checkable />
  </Tree>
</div>
