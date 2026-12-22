<script lang="ts">
  import { Tree, TreeItems, type TreeItemData } from "@fractaldesign/negentropy-ui/tree"

  const folders: TreeItemData[] = [
    { value: "inbox", label: "Inbox", children: [
      { value: "updates", label: "Updates" },
      { value: "forums", label: "Forums" },
      { value: "promotions", label: "Promotions" },
    ] },
    { value: "projects", label: "Projects", children: [
      { value: "website", label: "Website" },
      { value: "mobile", label: "Mobile app" },
    ] },
    { value: "archive", label: "Archive" },
    { value: "trash", label: "Trash" },
  ]

  let selected = $state(["updates", "website"])
</script>

<div class="w-80 max-w-full space-y-3">
  <p class="font-mono text-xs text-muted">{selected.length} selected: {selected.join(", ")}</p>
  <Tree
    aria-label="Folders"
    items={folders}
    mode="multiple"
    bind:value={selected}
    expandOnPress={false}
    defaultExpanded={["inbox", "projects"]}
  >
    <TreeItems items={folders} />
  </Tree>
</div>
