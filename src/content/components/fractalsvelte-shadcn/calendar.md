---
title: "Calendar"
description: "A calendar component that allows users to select a date or a range of dates."
source: "packages/fractalsvelte-shadcn/docs/content/components/calendar.md"
---
## Installation

Install `bits-ui` and `@internationalized/date`:

```sh
pnpm add bits-ui @internationalized/date -D
```

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import { getLocalTimeZone, today } from "@internationalized/date";
  import { Calendar } from "@fractaldesign/fractalsvelte-shadcn/calendar";

  let value = $state(today(getLocalTimeZone()));
</script>
```

```svelte showLineNumbers
<Calendar type="single" bind:value class="rounded-lg border" />
```

See the [Bits UI Calendar](https://bits-ui.com/docs/components/calendar) documentation for more information.

## About

The `<Calendar />` component is built on top of the [Bits UI Calendar](https://bits-ui.com/docs/components/calendar) component, which uses the [@internationalized/date](https://react-spectrum.adobe.com/internationalized/date/index.html) package to handle dates.

## Date Picker

You can use the `<Calendar />` component to build a date picker. See the [Date Picker](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/date-picker.md) page for more information.

## Basic

A basic calendar component. We used `class="rounded-lg border"` to style the calendar.

## Range Calendar

Use the [`RangeCalendar`](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/range-calendar.md) component to enable range selection.

## Month and Year Selector

Use `captionLayout="dropdown"` to show month and year dropdowns.

## Presets

## Date and Time Picker

## Booked dates

## Custom Cell Size

You can customize the size of calendar cells using the `--cell-size` CSS variable. You can also make it responsive by using breakpoint-specific values:

```svelte showLineNumbers
<Calendar
  type="single"
  bind:value
  class="rounded-lg border [--cell-size:--spacing(11)] md:[--cell-size:--spacing(12)]"
/>
```

Or use fixed values:

```svelte showLineNumbers
<Calendar
  type="single"
  bind:value
  class="rounded-lg border [--cell-size:2.75rem] md:[--cell-size:3rem]"
/>
```
