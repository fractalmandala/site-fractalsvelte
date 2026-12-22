---
title: "Date Picker"
description: "A date picker component with range and presets."
source: "packages/fractalsvelte-shadcn/docs/content/components/date-picker.md"
---
## Installation

The Date Picker is built using a composition of the `<Popover />` and either the `<Calendar />` or `<RangeCalendar />` components.

See installations instructions for the [Popover](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/popover.md#installation), [Calendar](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/calendar.md#installation), and [Range Calendar](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/range-calendar.md#installation) components.

## Usage

```svelte showLineNumbers title="lib/components/example-date-picker.svelte"
<script lang="ts">
  import CalendarIcon from "@lucide/svelte/icons/calendar";
  import {
    type DateValue,
    DateFormatter,
    getLocalTimeZone,
  } from "@internationalized/date";
  import { cn } from "$lib/utils.js";
  import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
  import { Calendar } from "@fractaldesign/fractalsvelte-shadcn/calendar";
  import * as Popover from "@fractaldesign/fractalsvelte-shadcn/popover";

  const df = new DateFormatter("en-US", {
    dateStyle: "long",
  });

  let value = $state<DateValue>();
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button
        variant="outline"
        class={cn(
          "w-[280px] justify-start text-start font-normal",
          !value && "text-muted-foreground"
        )}
        {...props}
      >
        <CalendarIcon class="me-2 size-4" />
        {value ? df.format(value.toDate(getLocalTimeZone())) : "Select a date"}
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-auto p-0">
    <Calendar bind:value type="single" initialFocus captionLayout="dropdown" />
  </Popover.Content>
</Popover.Root>
```

## Composition

A date picker is built from `Popover` and `Calendar` (there is no `DatePicker` root component):

```text
Popover.Root
├── Popover.Trigger
└── Popover.Content
    └── Calendar
```

## Basic

A basic date picker component.

## Range Picker

A date picker component for selecting a range of dates.

## Date of Birth

A date picker component for selecting a date of birth. This component includes a dropdown caption layout for date and month selection.

## Input

A date picker component with an input field for selecting a date.

## Time Picker

A date picker component with a time input field for selecting a time.

## Natural Language Picker

This component uses the `chrono-node` library to parse natural language dates.
