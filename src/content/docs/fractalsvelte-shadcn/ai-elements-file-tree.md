---
title: "File Tree"
description: "The files the agent changed, as a folder tree."
source: "packages/fractalsvelte-shadcn/docs/content/ai-elements/file-tree.md"
---
File Tree is the files the agent changed, shown as folders you can open. A folder is a [Collapsible](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/collapsible.md). A file is a [Button](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/button.md). For a single file the agent read or edited, use a [Tool](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/ai-elements/tool.md) line instead.

## Installation

File Tree is built with the [Collapsible](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/collapsible.md) and [Button](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/button.md) components.

## Usage

Render nodes recursively. Nest each folder's children in its `Collapsible.Content`.

```svelte showLineNumbers
{#if node.type === "folder"}
  <Collapsible.Root open class="group/folder">
    <Collapsible.Trigger>
      {#snippet child({ props })}
        <Button
          {...props}
          variant="ghost"
          size="sm"
          class="w-full justify-start"
        >
          <ChevronRightIcon
            class="transition-transform group-data-[state=open]/folder:rotate-90"
          />
          <FolderIcon />
          {node.name}
        </Button>
      {/snippet}
    </Collapsible.Trigger>
    <Collapsible.Content>
      <div class="ml-4 flex flex-col">
        {#each node.children as child (child.path)}
          <FileTreeNode node={child} />
        {/each}
      </div>
    </Collapsible.Content>
  </Collapsible.Root>
{/if}
```

```svelte showLineNumbers
<Button
  variant="ghost"
  size="sm"
  class="w-full justify-start"
  onclick={() => onSelect(node.path)}
>
  <FileIcon />
  {node.name}
</Button>
```

See [Collapsible](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/collapsible.md#file-tree).
