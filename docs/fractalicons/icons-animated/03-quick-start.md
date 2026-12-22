---
title: Quick Start
id: 3
group: getting started
description: "Install the package, import an icon, pick a template, and choose when it animates."
---

From install to a working animated icon takes four steps.

## 1. Install

```sh
pnpm add @fractaldesign/icons-animated
```

(Or `npm install` or `yarn add`. See [Installation](/fractalicons/animated/docs/02-installation).)

## 2. Import an icon

Import a single named component from one set. Each icon is tree-shakeable, so importing `Gear` does not load the other 1,511 Phosphor icons.

```svelte
<script>
	import { Gear } from '@fractaldesign/icons-animated/phosphor';
</script>

<Gear />
```

Without a `template` the icon uses the default, `draw`, and it draws itself on when you hover over it.

## 3. Pick a template

Set the `template` prop to any of the 22 template ids:

```svelte
<Gear template="spin" />
```

Hover the gear and it turns once. Try a few more on the same icon:

```svelte
<Gear template="spin" />
<Gear template="draw" />
<Gear template="jelly" />
<Gear template="tada" />
```

The full list is in the [Templates Catalog](/fractalicons/animated/docs/16-templates-catalog).

## 4. Choose when it animates

By default an icon animates on hover. Use `trigger="mount"` to play once when the icon appears, or `trigger="controlled"` to play while a boolean is `true`:

```svelte
<Gear template="jelly" trigger="mount" />
<Gear template="draw" trigger="controlled" active={isOpen} />
```

See [Triggers](/fractalicons/animated/docs/08-triggers) for the details.