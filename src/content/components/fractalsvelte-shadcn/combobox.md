---
title: "Combobox"
description: "Autocomplete input with a list of suggestions."
source: "packages/fractalsvelte-shadcn/docs/content/components/combobox.md"
---
## Installation

The Combobox is built using a composition of the `<Popover />` and the `<Command />` components.

See installation instructions for the [Popover](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/popover.md#installation) and the [Command](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/command.md#installation) components.

## Usage


```svelte title="lib/components/example-combobox.svelte"
<script lang="ts">
  import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
  import { tick } from "svelte";
  import * as Command from "@fractaldesign/fractalsvelte-shadcn/command";
  import * as Popover from "@fractaldesign/fractalsvelte-shadcn/popover";
  import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";

  const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

  let open = $state(false);
  let value = $state("");
  let triggerRef = $state<HTMLButtonElement>(null!);

  // We want to refocus the trigger button when the user selects
  // an item from the list so users can continue navigating the
  // rest of the form with the keyboard.
  function closeAndFocusTrigger() {
    open = false;
    tick().then(() => {
      triggerRef.focus();
    });
  }
</script>

<Popover.Root bind:open>
  <Popover.Trigger bind:ref={triggerRef}>
    {#snippet child({ props })}
      <Button
        {...props}
        variant="outline"
        class="w-[200px] justify-between font-normal"
        role="combobox"
        aria-expanded={open}
      >
        {value || "Select a framework"}
        <ChevronDownIcon class="text-muted-foreground" />
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-[200px] p-0">
    <Command.Root>
      <Command.Input placeholder="Search framework..." />
      <Command.List>
        <Command.Empty>No items found.</Command.Empty>
        <Command.Group>
          {#each frameworks as framework (framework)}
            <Command.Item
              value={framework}
              data-checked={value === framework}
              onSelect={() => {
                value = framework;
                closeAndFocusTrigger();
              }}
            >
              {framework}
            </Command.Item>
          {/each}
        </Command.Group>
      </Command.List>
    </Command.Root>
  </Popover.Content>
</Popover.Root>
```


## Basic

A simple combobox with a list of frameworks.

## Groups

Use `<Command.Group />` and `<Command.Separator />` to group items.

## Custom Items

You can render a custom component inside `<Command.Item />`.

## Invalid

Use the `aria-invalid` prop to make the combobox invalid.

## Disabled

Use the `disabled` prop to disable the combobox.

## Popup

You can trigger the combobox from a button or any other component by using the `child` snippet on `<Popover.Trigger />`. Place the `<Command.Input />` inside the `<Popover.Content />`.
