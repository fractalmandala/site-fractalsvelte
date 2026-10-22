---
title: "Component docs from the AST: a blueprint, an extractor and a gate that checks names"
dek: "A Svelte 5 library documents itself by reading its own TypeScript syntax tree. Re-running the extractor against the committed manifest shows what the gate guards and what it does not."
kind: Guide
projects: create-docs-svelte, machines-ui (scripts/docs-gen.ts, extract-docs.ts), fractalsvelte-ui (scripts/extract-docs.mjs, scripts/docs-check.mjs), fractalsvelte (scripts/check-docs.ts, DocPage.svelte)
status: create-docs-svelte - module, v1.0.0, blueprint plus a 106-line extractor; machines-ui - full pipeline, 79 documented components; fractalsvelte-ui - published, v0.8.0, 124 documented components; fractalsvelte - docs site
date: 2026-10-21
---

# Component docs from the AST: a blueprint, an extractor and a gate that checks names

`pnpm docs:check` in `fractalsvelte-ui` prints two lines: `Running documentation quality gate...` and `Documentation check PASSED. 124 components verified with zero drift.`

I then did the thing the gate does not do. I copied the package's scripts and sources into a scratch folder, re-ran its extractor, and compared the fresh manifest with the committed one. Four of the 124 components differed. `Button` documents its `shape` default as `'rounded'`; the source says `shape = 'modern'`. `CloseButton` has gained `variant` and `shape` props that the manifest has never heard of. `Breadcrumb` and `ButtonGroup` embed old CSS in their captured source. The committed manifest is dated 16 October and `Button.svelte` was last changed on the 20th.

The gate told the truth about what it checks. This guide describes the pipeline, what each piece verifies, and the small change that would make "zero drift" mean what it says.

## Four pieces

The documentation chain has four parts. Three are libraries or modules and one is the site that renders them.

**`create-docs-svelte`** is a module in `modules/`: a written blueprint (`BLUEPRINT.md` plus four step documents), a schema (`ComponentDoc`, `PropDoc`, `PropRow`), a five-section doc page template in Svelte (demo, variants, usage, props table, API reference; 923 lines of Svelte across six files) and a runtime folder holding a small syntax highlighter. Its one working script is `pipeline/extract-props.mjs`, 106 lines.

**`machines-ui`** is where the blueprint is fully implemented, and I found it last. Its `pnpm docs:gen` builds the package, runs Sveld to write `src/docs/data/COMPONENT_API.json`, then runs `scripts/extract-docs.ts`, which reads each component with both the TypeScript AST and Svelte's own parser and adds union values, the CSS tokens a component reads, motion flags and related components. It fails on Sveld diagnostics, on an `@example` that is not valid markup or passes a prop the component lacks, and on a prop that is declared and never read; `docs:gen:strict` also fails on any undocumented prop. Its `docs:api:check` compares the current API with the committed snapshot. The blueprint describes this system, and the module is the part of it that was extracted.

**`fractalsvelte-ui`** is a lighter variant of the same idea. Its `scripts/extract-docs.mjs` (261 lines) scans `src/lib/components/` and writes `documentation/manifest.json`; `scripts/docs-check.mjs` (106 lines) is the gate; authored descriptions live in ten small files under `documentation/descriptions/`. The README calls it an "AST-Driven Documentation Pipeline", and the manifest holds 124 components and 830 prop rows.

**`fractalsvelte`** is the docs site. `scripts/copy-docs.ts` copies each package's manifest into `src/lib/generated/components/`, and `scripts/check-docs.ts` audits the copies. The site renders them through its own `DocPage.svelte` (307 lines). I found no import of the blueprint module's template in the site. The module and the site share a design and no code.

## How the extractor reads a component

Both extractors do the same four things, and the first one explains what they miss. They split the `.svelte` file with a regular expression for `<script ...>` blocks, separate the module script from the instance script, and hand the text to the TypeScript compiler API (`ts.createSourceFile`). Then they walk the tree:

```js
// interface Props, or any interface whose name ends in Props
if (ts.isInterfaceDeclaration(n) && (n.name.text === 'Props' || n.name.text.endsWith('Props'))) { ... }

// let { a, b = 1, c = $bindable() }: Props = $props()
if (ts.isVariableDeclaration(n) && ts.isObjectBindingPattern(n.name)
    && /\$props\(\)/.test(n.initializer.getText(sf))) { ... }
```

Interface members give names, types and optionality. The destructuring gives defaults and `$bindable()` markers. Heritage clauses give `extends`. Nothing in the process compiles Svelte; it reads the TypeScript inside the file as text.

The design works when the convention holds. I ran the module's `extract-props.mjs` on the two libraries to see how far the convention reaches:

| Library | `.svelte` files | Components extracted | Prop rows | With defaults | `$bindable` | Extend an interface |
| --- | --- | --- | --- | --- | --- | --- |
| `fractalsvelte-ui` (`src/lib`) | 266 | 144 | 1,179 | 766 | 52 | 112 |
| `sveltearc` (`src/lib/components`) | 75 | 70 | 10 | 0 | 0 | 0 |

For `fractalsvelte-ui` the interface lives inside the component's script, as the blueprint prescribes, and the table is rich. For `sveltearc`, whose components import `Props` from a sibling `.types.ts` file (see the previous guide), 69 of the 70 "components" come back with an empty prop list, and the script exits successfully. The last line it prints is `Extracted 70 components`. A reader who does not open the output would conclude the tool worked.

Two smaller facts sit in the same function. The module's version looks up `n.jsDoc` on the interface and stores the result in a variable `jsDoc` that nothing reads, so no description reaches the output even though `PropRow` has a `description?` field (the live extractor, below, reads the comment on each member instead). And the extractor emits five fields per prop (`name`, `type`, `required`, `default`, `bindable`) while the blueprint's `ComponentDoc` schema has about fifteen, including slots, CSS tokens, motion and a11y notes.

The `fractalsvelte-ui` extractor is the more complete one. Its manifest carries `importSnippet`, `usageSnippet`, `extends`, `props`, `snippets` (179 across the library), `types` and the verbatim `code`, and it merges in authored descriptions. In the fresh run, every one of the 124 components had a description, and 204 of the 830 props did (25%).

## A worked record

The best way to see the live extractor's output is one record. `Button` in the fresh manifest has 8 props (`variant`, `size`, `shape`, `type`, `loading`, `disabled`, `href`, `class`), 3 snippets, and `extends: { base: 'HTMLButtonAttributes', omit: ['type'] }`, which comes from a small parser for `extends Omit<HTMLButtonAttributes, 'type'>`. A prop row looks like this:

```json
{ "name": "variant", "type": "Variant", "optional": true,
  "default": "'primary'", "bindable": false, "description": null }
```

Snippets are separated from props by testing whether the type text contains the word `Snippet`, so `children`, `icon` and `footer` land in their own list. The `category` is the folder the file sits in (`actions`, `forms`, `overlays` and seven more). The documented set is whatever the library's barrel exports: the extractor reads `src/lib/index.ts` for lines of the form `default as Name }` and keeps only the files with those names, which is how 266 `.svelte` files become 124 documented components.

## Where the live extractor is brittle

It parses scripts with regular expressions before the TypeScript parser ever sees them, and each expression encodes an assumption. I tested the patterns directly.

| Input | Result |
| --- | --- |
| `<script>` and `<script lang="ts">` | matched |
| `<script lang="ts" generics="T">` | matched |
| `<script generics="T" lang="ts">` | **not matched** |
| `<script module lang="ts">` | **not matched** |
| `let { a = 1 }: Props = $props()` | defaults read |
| `let { a = 1 } = $props()` | defaults skipped |
| `let { a = 1 }: ButtonProps = $props()` | defaults skipped |

The interface must be literally named `Props`. Types in a `<script module>` block, the very place the module's own blueprint tells authors to put them, are invisible to this extractor. None of the 124 components uses a module script today, which is why the extractor works, and it also means the blueprint and the live script disagree about where types live. A library that followed the blueprint would get empty tables from the live script. The failure mode is the one found in `sveltearc` above: no error, no warning, a shorter record.

## Usage snippets are templates

The `usageSnippet` field is built by `buildUsage`, which takes the first three props that have a non-empty default and writes them as attributes, then appends `Click me` as children if the component has a `children` snippet. In the fresh manifest, 77 of 124 snippets contain that literal placeholder. `Button` reads `<Button variant={'primary'} size={'md'} shape={'modern'}>Click me</Button>`, which is fine. `AppShell` reads `<AppShell sidebarCollapsed={false} sidebarWidth={'260px'} collapsedWidth={'64px'}>Click me</AppShell>`, which renders a full-page shell around two words. The snippet is generated from the props, so it can never name a prop that does not exist, and that is the extent of its verification. It does not compile or render the example, and it cannot say whether `Click me` makes sense as a child. A reader who copies the snippet gets a start and not a tested example.

## What the blueprint promises, and what exists

The blueprint states its guarantees in strong terms. The first line of its feature list reads: "Usage examples and live previews are validated against the component's actual interface at build time. Stale props break CI." Beside it sit a Sveld pass that produces `data/COMPONENT_API.json`, and a command, `docs:api:check`, that compares the current extraction with that committed snapshot. The status differs by project.

| Blueprint promise | `create-docs-svelte` | `machines-ui` | `fractalsvelte-ui` |
| --- | --- | --- | --- |
| Props, defaults, bindings from the TypeScript AST | yes (5 fields) | yes, plus union values, tokens, motion | yes, plus JSDoc and snippets |
| Sveld inventory (`COMPONENT_API.json`) | no | yes, file dated 15 October | no |
| `docs:api:check` snapshot diff | no | yes, in `package.json` | no |
| Examples validated against the real props | no | yes, `@example` blocks and preview props | no; snippets are generated |
| Props type in `<script module>` | prescribed | required by `docs-check-file.ts` | not readable by the extractor |
| Five-section doc page template | present | has its own docs routes | site uses its own `DocPage.svelte` |

I checked `machines-ui` the way I checked the other library: I copied its sources and scripts to a scratch folder and re-ran `extract-docs.ts`. It reported `extracted 79 components (598 props)` and `gaps: 0 (0 undocumented props)`, and the regenerated `components.json` was identical to the committed one. That is the result the other gate should be able to produce. The module's README and `pipeline/README.md` describe the three-phase flow in the present tense, and a reader who opens only the module finds one script and no Sveld.

## What the live gate checks

`docs-check.mjs` loads the manifest and the description files, then applies four rules. Every component in the manifest has an authored description. Every description names a real component. Every manifest entry has an import snippet and at least 20 characters of captured source. Descriptions shorter than 20 characters or containing marketing words (`cutting-edge`, `revolutionary`, `world-class`, `unbelievable`) draw a warning. The gate reads the committed manifest. It never reads a `.svelte` file.

So "zero drift" means the manifest and the descriptions agree with each other. It cannot see that a source file has moved on, which is the case I measured: four components out of 124 in the four days between the manifest's date and the latest source edit, including one wrong default in the library's flagship `Button` doc.

The site's `check-docs.ts` is more interesting. Its stated goal is field coverage: every key that a manifest carries must either be rendered by `DocPage.svelte` or be listed in a `NOT_RENDERED` table with a reason, so that "when a package's extractor learns a new field, this fails until the site shows it". That is a good idea, and I would copy it for other generators. The same script fails on "a stale copied manifest", which compares the site's copy with the package's committed manifest. Both are the same stale file, so the check passes. Run in this checkout it prints:

```
warn  fractalsvelte-ui: 124 components, 830 props (25% described), 124 demos
warn  fstyled: 124 components, 823 props (13% described), 124 demos
warn  machines-ui: 78 components, 594 props (88% described), 78 demos
check-docs: ok
```

The warnings are a description-coverage measure, so the thin spot is visible: three-quarters of `fractalsvelte-ui`'s prop rows have no prose, and `machines-ui`, which fills nearly nine in ten, shows the target. The site also documents the `fractalstyler` edition of the same components (`manifest.styler.json`, 823 props), which has its own check script.

## Making the gate honest

The change that closes the gap is small. Before checking descriptions, `docs-check.mjs` should run the extraction in memory, using the same function `extract-docs.mjs` uses, and compare the result with the committed manifest, ignoring the `generatedAt` stamp. Any difference fails with the component name and the field that changed:

```js
const fresh = await extractManifest();            // same code path as docs:extract
const stale = manifest.components.filter((c) => {
  const f = freshByName.get(c.name);
  return !f || JSON.stringify(f) !== JSON.stringify(c);
});
if (stale.length) errors.push(`Manifest out of date: ${stale.map((c) => c.name).join(', ')} - run pnpm docs:extract`);
```

That needs `extract-docs.mjs` to export its core function instead of writing a file as a side effect, a few lines of refactoring. `machines-ui` is the model to copy; its `docs:api:check` and `docs:gen:strict` are the stricter version of this change. The four-day gap I measured would have failed the check on 20 October. The blueprint's snapshot idea then falls out of the same machinery: commit the manifest, fail on any diff, and let the author regenerate deliberately.

Two further changes are worth the effort. Teach the extractor to follow an imported `Props` type to its `.types.ts` file, so `sveltearc` and other split-file libraries produce tables, and have it exit non-zero when more than a threshold of components come back empty. And make the module's extractor do what the live one already does with JSDoc: carry each interface member's comment into `description`. The live extractor reads `m.jsDoc` for every member, which is where its 204 described props come from, and the figure rises only as fast as someone writes comments.

## Using it

In `machines-ui`: `pnpm docs:gen` runs the full pipeline, `pnpm docs:gen:strict` adds the undocumented-prop failure, `pnpm docs:api:check` compares against the committed snapshot and `pnpm docs:check:file <component>` checks one file with no shared output. In `fractalsvelte-ui`: `pnpm docs:extract` regenerates `manifest.json`, `pnpm docs:extract:styler` regenerates the `fractalstyler` edition, and `pnpm docs:check` runs the gate. In `fractalsvelte`: `pnpm docs:sync` copies the manifests and syncs the docs, and `pnpm check:docs` audits them. To add a component, write it with an exported `interface Props` in its own script, add its description to the matching file under `descriptions/` and run the extract before the check. To run the module's extractor on another library: `node pipeline/extract-props.mjs <componentsDir> <outputFile>`, after installing `typescript`.

## The limitation you will hit first

You change a default in a component, run `docs:check`, and it passes. The page on the docs site keeps showing the old default until someone remembers to extract and sync. Add the freshness comparison above and the check fails at the moment you forget. Until then, run `docs:extract` before every commit that touches a component.

## Credits

The extractors use the TypeScript compiler API. `machines-ui` runs Sveld, the Svelte component documentation tool from the Carbon Design System team, as the source of its component API snapshot.
