---
title: Adding an Icon Set
id: 25
group: guides-and-advanced
description: "For maintainers: adding an icon family from a pinned upstream release to @fractaldesign/icons-animated, end to end."
---

This page is for maintainers of the package. It describes how an icon set gets from a pinned upstream release into `src/lib/<set>/`, and out through a subpath.

The steps are the same for every set. The set's name, folders and file names are the only parts that change.

## What a set is

A set is a group of one or more **variants**. Each variant is a folder of SVG files, one file per icon. Icons are matched across variants by name.

```
vendor/icons/<family>-<variant>/
  cloud-lightning-light.svg
  heart.svg
  …
```

Every icon needs a file in at least one variant. It does not need one in each.

## Step 1: pin the source

Add an entry for each variant to the `icons-animated` section of `sources.json` at the repository root. Give it the upstream source, the folder inside it, the licence and the expected icon count:

```json
"my-family-outline": {
	"upstream": "My Icons",
	"license": "MIT",
	"localCount": 300,
	"source": { "type": "github", "repo": "owner/my-icons", "ref": "v1.0.0" },
	"dir": "svg/outline",
	"status": "exact"
}
```

`source.type` is `github` (a repository and a tag or commit) or `npm` (a package and a version). `dir` can use `*` for folders of folders, and `filter` or `addSuffix` for the file names.

## Step 2: fetch the SVGs

From `packages/icons-animated`:

```sh
pnpm sources
```

This downloads each pinned source into `.sources/`, which is not committed, and copies the SVGs into `vendor/icons/`. The `vendor/` folder is git-ignored. To fetch one family:

```sh
node ../../scripts/fetch-sources.mjs icons-animated my-family-outline
```

## Step 3: add the set to `SETS`

Open `scripts/transform.mjs` and add an entry to `SETS`:

```js
{
	name: 'myfamily',
	variants: {
		outline: 'vendor/icons/my-family-outline',
		solid: 'vendor/icons/my-family-solid',
	},
	defaultVariant: 'outline',
	nameFromFile: stripVariant,
	stripSuffix: {},
},
```

- `name` is the subpath (`/myfamily`) and the folder under `src/lib/`.
- `variants` maps each variant name to its folder under the package.
- `defaultVariant` is used when `variant` is not given. It must be one of the keys in `variants`.
- `nameFromFile` turns a file name into an icon name. `stripVariant` removes the variant word from the end of the name, and is correct for most sets.

## Step 4: generate

```sh
pnpm generate
```

This writes `src/lib/myfamily/icons/*.svelte` and `src/lib/myfamily/index.ts`. See [Codegen Pipeline](/fractalicons/animated/docs/26-codegen-pipeline).

Check the counts that the script prints. A count that is lower than the source folder usually means a name collided, or a file was not matched.

## Step 5: add the subpath

Add the entry point to `exports` in `package.json`:

```json
"./myfamily": {
	"types": "./dist/myfamily/index.d.ts",
	"svelte": "./dist/myfamily/index.js",
	"default": "./dist/myfamily/index.js"
}
```

Consumers can now import from `@fractaldesign/icons-animated/myfamily`.

## Step 6: licence and notice

Regenerate `NOTICE.md` from `sources.json`:

```sh
pnpm notice
```

Check that the new family's licence is listed correctly. Apache 2.0 and MPL 2.0 each have their own requirements, so read the upstream licence before you ship.

## Step 7: check the animations

Run the package's tests, then build and check it:

```sh
pnpm test
pnpm build
pnpm check
```

`pnpm test` runs the tests for the transform. `pnpm build` regenerates the icons, writes the notice and builds the package. `pnpm check` type-checks it.

Then check how the templates behave on the new set. The `tools/animation-census` package measures each template on each family in a real browser, and writes the support data in `src/lib/support.ts`. Run it with:

```sh
pnpm --filter @fractaldesign/animation-census all
```

Don't edit `src/lib/support.ts` by hand. It is generated.

## Step 8: update the docs

Add the set to the tables in the package README, [Installation](/fractalicons/animated/docs/02-installation), [Icon Type](/fractalicons/animated/docs/07-icon-type) and [Templates Catalog](/fractalicons/animated/docs/16-templates-catalog), and to the licence table in [License](/fractalicons/animated/docs/05-license).

## Naming problems

- **Names that start with a digit** become `Icon` followed by the name: `24-hours` becomes `Icon24Hours`.
- **Variant words in the middle of a name** are kept. Only the variant word at the very end of a file name is removed. `cloud-lightning-light.svg` becomes `CloudLightning`.
- **Two names that become the same component** overwrite each other silently. Check the count after generating.
- **Names that collide across sets** are fine, because each set has its own subpath. Alias one of them in the consumer's import.
