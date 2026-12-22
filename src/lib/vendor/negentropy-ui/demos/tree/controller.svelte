<script lang="ts">
  import { Tree, TreeItems, createTreeController, type TreeItemData } from "@fractaldesign/negentropy-ui/tree"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const sections: TreeItemData[] = [
    { value: "account", label: "Account", children: [
      { value: "profile", label: "Profile" },
      { value: "security", label: "Security", children: [
        { value: "password", label: "Password" },
        { value: "two-factor", label: "Two-factor authentication" },
      ] },
    ] },
    { value: "workspace", label: "Workspace", children: [
      { value: "members", label: "Members" },
      { value: "billing", label: "Billing" },
    ] },
  ]

  const settings = createTreeController()
</script>

<div class="w-80 max-w-full space-y-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => settings.expandAll()}>Expand all</Button>
    <Button size="sm" tone="outline" onclick={() => settings.collapseAll()}>Collapse all</Button>
    <Button
      size="sm"
      tone="outline"
      onclick={() => {
        settings.setValue("two-factor")
        settings.reveal("two-factor")
      }}
    >
      Find two-factor
    </Button>
  </div>
  <Tree aria-label="Settings" items={sections} controller={settings}>
    <TreeItems items={sections} />
  </Tree>
</div>
