<script lang="ts">
  import { Tree, type TreeItemData } from "@fractaldesign/negentropy-ui/tree"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  const groceries: TreeItemData[] = [
    { value: "fruit", label: "Fruit", children: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
      { value: "pear", label: "Pear", disabled: true },
    ] },
    { value: "bakery", label: "Bakery", children: [
      { value: "bread", label: "Bread" },
      { value: "bagels", label: "Bagels" },
    ] },
    { value: "milk", label: "Milk" },
  ]

  let locked = $state(false)
</script>

<div class="w-80 max-w-full space-y-3">
  <Button size="sm" tone="outline" aria-pressed={locked} onclick={() => (locked = !locked)}>
    {locked ? "Enable tree" : "Disable tree"}
  </Button>
  <Tree aria-label="Groceries" items={groceries} disabled={locked} defaultExpanded={["fruit"]} />
</div>
