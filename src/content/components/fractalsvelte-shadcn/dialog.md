---
title: "Dialog"
description: "A window overlaid on either the primary window or another dialog window, rendering the content underneath inert."
source: "packages/fractalsvelte-shadcn/docs/content/components/dialog.md"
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
  import * as Dialog from "@fractaldesign/fractalsvelte-shadcn/dialog";
</script>
```

```svelte showLineNumbers
<Dialog.Root>
  <Dialog.Trigger>Open</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Are you absolutely sure?</Dialog.Title>
      <Dialog.Description>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </Dialog.Description>
    </Dialog.Header>
  </Dialog.Content>
</Dialog.Root>
```

## Custom Close Button

Replace the default close control with your own button.

## No Close Button

Use `showCloseButton={false}` to hide the close button.

## Sticky Footer

Keep actions visible while the content scrolls.

## Scrollable Content

Long content can scroll while the header stays in view.
