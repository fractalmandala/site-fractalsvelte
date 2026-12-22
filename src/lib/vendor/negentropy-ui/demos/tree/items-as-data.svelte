<script lang="ts">
  import { Tree, type TreeItemData } from "@fractaldesign/negentropy-ui/tree"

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
</script>

<Tree aria-label="Groceries" items={groceries} defaultExpanded={["fruit"]} />
