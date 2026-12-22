---
title: "Empty"
description: "Use the Empty component to display an empty state."
source: "packages/fractalsvelte-shadcn/docs/content/components/empty.md"
---
## Installation

### Copy and paste the following code into your project.

## Usage

```svelte
<script lang="ts">
  import * as Empty from "@fractaldesign/fractalsvelte-shadcn/empty";
  import FolderCodeIcon from "@tabler/icons-svelte/icons/folder-code";
</script>
```

```svelte
<Empty.Root>
  <Empty.Header>
    <Empty.Media variant="icon">
      <FolderCodeIcon />
    </Empty.Media>
    <Empty.Title>No data</Empty.Title>
    <Empty.Description>No data found</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button>Add data</Button>
  </Empty.Content>
</Empty.Root>
```

## Outline

Use the `border` utility class to create an outline empty state.

## Background

Use the `bg-*` and `bg-gradient-*` utilities to add a background to the empty state.

## Avatar

Use the `Empty.Media` component to display an avatar in the empty state.

## Avatar Group

Use the `Empty.Media` component to display an avatar group in the empty state.

## InputGroup

You can add an `InputGroup` component to the `Empty.Content` component.
