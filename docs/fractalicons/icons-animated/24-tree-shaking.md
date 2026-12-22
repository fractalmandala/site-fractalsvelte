---
title: Tree Shaking and Subpaths
id: 24
group: guides-and-advanced
description: "How named imports and the subpath exports keep your bundle to the icons you use."
---

The package is built to add only what you import. Two things make that work: named imports for each icon, and one subpath for each set.

## Per-icon tree shaking

Each icon is its own `.svelte` file, such as `src/lib/phosphor/icons/Gear.svelte`. Each set has an `index.ts` that re-exports its icons by name.

```ts
import { Gear } from '@fractaldesign/icons-animated/phosphor';
```

Your bundler follows that import to `Gear.svelte`, and to nothing else in the set. The other 1,511 Phosphor icons are dropped, because nothing uses them. The same holds for every set.

The package marks no JavaScript as having side effects. Its `package.json` says:

```json
"sideEffects": ["**/*.css"]
```

This tells the bundler it may drop any unused export. Only CSS is kept, because CSS can have effects of its own.

## Subpath exports

Each set has an entry point in the package's `exports` map:

```json
{
	"exports": {
		".":          { "types": "./dist/index.d.ts",          "svelte": "./dist/index.js" },
		"./phosphor": { "types": "./dist/phosphor/index.d.ts", "svelte": "./dist/phosphor/index.js" },
		"./remix":    { "types": "./dist/remix/index.d.ts",    "svelte": "./dist/remix/index.js" },
		"./flowbite": { "types": "./dist/flowbite/index.d.ts", "svelte": "./dist/flowbite/index.js" },
		"./hero":     { "types": "./dist/hero/index.d.ts",     "svelte": "./dist/hero/index.js" },
		"./ion":      { "types": "./dist/ion/index.d.ts",      "svelte": "./dist/ion/index.js" }
	}
}
```

The root entry (`.`) has no icons. It holds the engine, the templates and the types, and is small.

Importing from a set brings in that set's entry point, and the engine. It does not bring in the other sets.

```ts
// Engine and templates only. No icons.
import { AnimatedIcon, TEMPLATES } from '@fractaldesign/icons-animated';

// Phosphor icons. Remix, Flowbite, Heroicons and Ionicons are not loaded.
import { Gear } from '@fractaldesign/icons-animated/phosphor';
```

## Checking your build

Build your app with its normal bundler, then search the output for an icon you did not import. It should not be there.

```ts
// app.ts
import { Gear, Heart } from '@fractaldesign/icons-animated/phosphor';
console.log(Gear, Heart);
```

Only `Gear` and `Heart` should appear in the output for this file.

## Icons from `@fractaldesign/icons`

The `icon` prop on `AnimatedIcon` takes any icon object with `body` and `viewBox`. Import only the icon you pass, and the rest of `@fractaldesign/icons` stays out of your bundle. See [Usage](/fractalicons/animated/docs/04-usage).
