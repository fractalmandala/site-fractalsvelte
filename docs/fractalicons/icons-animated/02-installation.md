---
title: Installation
id: 2
group: getting started
description: "Install with pnpm, npm or yarn, the Svelte 5 peer dependency, and the subpath import paths."
---

Install `@fractaldesign/icons-animated` with your package manager. The package has one peer dependency, Svelte 5, and no other runtime dependencies.

```bash
pnpm add @fractaldesign/icons-animated
```

```bash
npm install @fractaldesign/icons-animated
```

```bash
yarn add @fractaldesign/icons-animated
```

## Requirements

- **Svelte `^5.0.0`.** The components use `$props()`, `$state`, `$derived` and `$effect`. They will not run on Svelte 4 or 3.
- **A browser with the Web Animations API.** Every evergreen browser has it.

## Importing

The package has six entry points:

| Subpath | Contains | Variants (default first) |
| --- | --- | --- |
| `@fractaldesign/icons-animated` | `AnimatedIcon`, `TEMPLATES`, `TEMPLATE_IDS`, `getTemplate`, `clearProps`, `supports`, and types. No icons. | n/a |
| `@fractaldesign/icons-animated/phosphor` | 1,512 Phosphor icons | `regular`, `light`, `fill` |
| `@fractaldesign/icons-animated/remix` | 1,437 Remix icons | `line`, `fill` |
| `@fractaldesign/icons-animated/flowbite` | 444 Flowbite icons | `outline`, `solid` |
| `@fractaldesign/icons-animated/hero` | 324 Heroicons | `outline`, `solid` |
| `@fractaldesign/icons-animated/ion` | 515 Ionicons | `outline`, `filled` |

```ts
// The engine and its types
import { AnimatedIcon, TEMPLATES, getTemplate } from '@fractaldesign/icons-animated';

// Per-icon components: pick the set you need
import { Gear, Heart, ArrowRight } from '@fractaldesign/icons-animated/phosphor';
import { Home } from '@fractaldesign/icons-animated/remix';
```

> **Why subpaths?** Each set is independent. Importing from `/phosphor` never loads the other four sets. Within a set, your bundler keeps only the icons you import. See [Tree Shaking](/fractalicons/animated/docs/24-tree-shaking).

## Verifying the install

Put this in any `.svelte` file and hover the icon:

```svelte
<script>
	import { Gear } from '@fractaldesign/icons-animated/phosphor';
</script>

<Gear template="spin" />
```

If the gear spins when you hover over it, the install works. If not, see [Troubleshooting](/fractalicons/animated/docs/29-troubleshooting).