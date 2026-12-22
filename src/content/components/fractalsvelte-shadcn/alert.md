---
title: "Alert"
description: "Displays a callout for user attention."
source: "packages/fractalsvelte-shadcn/docs/content/components/alert.md"
---
## Installation

### Copy and paste the following code into your project.

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Alert from "@fractaldesign/fractalsvelte-shadcn/alert";
</script>
```

```svelte showLineNumbers
<Alert.Root>
  <InfoIcon />
  <Alert.Title>Heads up!</Alert.Title>
  <Alert.Description>
    You can add components and dependencies to your app using the cli.
  </Alert.Description>
  <Alert.Action>
    <Button variant="outline">Enable</Button>
  </Alert.Action>
</Alert.Root>
```

## Basic

A basic alert with an icon, title and description.

## Destructive

Use `variant="destructive"` to create a destructive alert.

## Action

Use `Alert.Action` to add a button or other action element to the alert.

## Custom Colors

You can customize the alert colors by adding custom classes such as `bg-amber-50 dark:bg-amber-950` to the `Alert.Root` component.
