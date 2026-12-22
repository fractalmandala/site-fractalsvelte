---
title: "Table"
description: "A responsive table component."
source: "packages/fractalsvelte-shadcn/docs/content/components/table.md"
---
## Installation

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Table from "@fractaldesign/fractalsvelte-shadcn/table";
</script>
```

```svelte showLineNumbers
<Table.Root>
  <Table.Caption>A list of your recent invoices.</Table.Caption>
  <Table.Header>
    <Table.Row>
      <Table.Head class="w-[100px]">Invoice</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head>Method</Table.Head>
      <Table.Head class="text-end">Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell class="font-medium">INV001</Table.Cell>
      <Table.Cell>Paid</Table.Cell>
      <Table.Cell>Credit Card</Table.Cell>
      <Table.Cell class="text-end">$250.00</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table.Root>
```

## Footer

Use the `<Table.Footer />` component to add a footer to the table.

## Actions

A table showing actions for each row using a `<DropdownMenu />` component.

## Data Table

You can use the `<Table />` component to build more complex data tables. Combine it with [@tanstack/table](https://tanstack.com/table) to create tables with sorting, filtering and pagination.

See the [Data Table](https://github.com/fractalmandala/fractalsvelte-shadcn/blob/main/docs/content/components/data-table.md) documentation for more information.

You can also see an example of a data table in the Tasks demo.
