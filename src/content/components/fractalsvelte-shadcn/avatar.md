---
title: "Avatar"
description: "An image element with a fallback for representing the user."
source: "packages/fractalsvelte-shadcn/docs/content/components/avatar.md"
---
## Installation

Install `bits-ui`:

```sh
pnpm add bits-ui -D
```

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Avatar from "@fractaldesign/fractalsvelte-shadcn/avatar";
</script>
```

```svelte showLineNumbers
<Avatar.Root>
  <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
  <Avatar.Fallback>CN</Avatar.Fallback>
</Avatar.Root>
```

## Basic

A basic avatar component with an image and a fallback.

## Badge

Use the `Avatar.Badge` component to add a badge to the avatar. The badge is positioned at the bottom right of the avatar.

Use the `class` prop to add custom styles to the badge such as custom colors, sizes, etc.

```svelte showLineNumbers
<Avatar.Root>
  <Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
  <Avatar.Fallback>CN</Avatar.Fallback>
  <Avatar.Badge class="bg-green-600 dark:bg-green-800" />
</Avatar.Root>
```

## Badge with Icon

You can also use an icon inside `<Avatar.Badge>`.

## Avatar Group

Use the `Avatar.Group` component to add a group of avatars.

## Avatar Group Count

Use `<Avatar.GroupCount>` to add a count to the group.

## Avatar Group with Icon

You can also use an icon inside `<Avatar.GroupCount>`.

## Sizes

Use the `size` prop to change the size of the avatar.

## Dropdown

You can use the `Avatar` component as a trigger for a dropdown menu.
