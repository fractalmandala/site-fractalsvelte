---
title: "Design-to-code round trips: marks, bridges and surgical AST edits"
dek: "Clicking a button in a canvas and having the right bytes change in the right file takes five stages. Running svelte-surface over 400 real components shows why the last one edits bytes and does not regenerate files."
kind: Review
projects: svelte-surface (apps), monocode (packages), svelte-design-studio (apps)
status: svelte-surface - app and library, v0.1.0, 107 tests pass in a scratch install (unit, jsdom bridge, real dev-server end to end); monocode - app, canvas route under build; svelte-design-studio - stock sv template, no round-trip code found
date: 2026-10-21
---

# Design-to-code round trips: marks, bridges and surgical AST edits

Take a small Svelte component, ask for the heading to read "Our best work" instead of "Our work", and compare two ways of getting there. The first way edits the bytes of the heading text and leaves everything else alone. The diff is one line:

```
-	<h1>Our work</h1>
+	<h1>Our best work</h1>
```

The second way parses the file, changes the AST node and prints the tree back out. I used Svelte 5.57.2's own `print` for that, with no edit applied at all, on a 17-line component. The diff is this:

```
-  // hero section
-  let { title = 'Hello', items = [] }: { ... } = $props();
+	// hero section
+	let { title = 'Hello', items = [] }: { ... } = $props();
 ...
-<section class="hero   big"   data-test = "x">
+<section class="hero   big" data-test="x">
 ...
-	{#each items as item}<li class="row">{item}</li>{/each}
-	<button
-	  class="btn"
-	  onclick={() => alert('hi')}>Go</button>
+
+	{#each items as item}
+		<li class="row">{item}</li>
+	{/each}
+
+	<button class="btn" onclick={() => alert('hi')}>Go</button>
 ...
-  .hero { padding: 2rem }
-</style>
+	.hero {
+		padding: 2rem;
+	}
+</style>
```

Nothing changed in meaning, and the diff touches the script, the markup and the style. A designer who nudged one heading has produced a commit that rewrites indentation across the file, which hides the nudge from review and fights every teammate with a different formatter. This is the whole case for the architecture of `svelte-surface`, and the rest of this review explains the architecture that makes the one-line diff possible, measures it on real components, and sets it beside the other approach in the monorepo, `monocode`.

## The loop

The README of `svelte-surface` states the loop in one line:

```
code ──marks──▶ DOM ──bridge──▶ host ──ref──▶ edit-engine ──bytes──▶ code ──HMR──▶ DOM
```

The design is the running dev server. A user points the tool at a SvelteKit project, the project's own `vite dev` runs, and the page appears in an iframe inside a workbench. Five stages carry a click back to a file. Marks put source locations on rendered elements. A bridge inside the frame turns a click into a message. The host resolves the message to a reference. The edit engine turns the reference plus an intent into a byte-range change. The file system and hot module replacement close the loop by re-rendering the page. Each stage has one job and a typed boundary, and the whole thing is small: 3,156 lines of TypeScript in `src`, of which the edit engine takes 603 and the in-frame bridge 584.

## Marks: source locations injected by the project's own compiler

A click on a rendered `<h1>` yields a DOM node. A file needs a location. The marks plugin bridges the two by injecting attributes at compile time. It is a Vite plugin placed first in the chain; it parses each `.svelte` file with the project's own `svelte/compiler`, in the modern AST for Svelte 5 and the legacy AST for Svelte 4, and injects three attributes in memory: `data-fs="file:line:col"` on every element, `data-fsi="Name|file:line:col"` on every component instance, and `data-fsu` with the usage chain on the top elements of a component. The disk file is never touched.

Here is the same component after marking, abbreviated:

```
<section data-fs="src/Hero.svelte:6:1" data-fsu={[__fsc, __fsi].filter(Boolean).join(' ') || undefined} class="hero   big" ...>
	<h1 data-fs="src/Hero.svelte:7:2">Our work</h1>
	<p data-fs="src/Hero.svelte:8:2">{title}</p>
	{#each items as item}<li data-fs="src/Hero.svelte:9:23" class="row">{item}</li>{/each}
```

Two design points sit in that output. Using the project's own compiler means the marks follow the project's Svelte version, so a Svelte 4 project and a Svelte 5 project both work with no bundled parser to drift. And every insertion happens on the same line as the tag it marks, which keeps line numbers true: a stack trace, a source map and a mark all agree about where line 9 is.

That claim is checkable, so I checked it at scale. I took 400 `.svelte` files from the component library `fractalsvelte-ui`, a corpus that includes the packaged copies under `.svelte-kit`, and marked every file. All 400 parsed. They produced 3,226 `data-fs` attributes. For each attribute I took the stated line and column in the original source and checked that the text there begins with `<`. All 3,226 did, with none off by one line or one column. The marked output has the same number of lines as the source in all 400 files. The invariant that the whole round trip depends on holds across a few thousand real elements.

A mark also carries a limit that the design admits. It names the place where an element is written, so an element rendered by `{#each}` has one mark and many DOM copies. The `Ref` type has an optional index `i` for that case: "copy index when one source line renders many copies". A click on the third list item resolves to the line of the `<li>` and the number 2.

## The bridge: a click becomes a typed message

Inside the iframe, a script installs an overlay in a shadow DOM that draws hover and selection boxes. A click resolves to a `Ref` by reading the nearest mark, and the overlay posts a message to the host. The protocol lives in `src/contract.ts` and has a small vocabulary. Messages from the frame: `ready`, `hover`, `select`, `dblclick`, `layers`, `route`, `navigate`, `scroll`, `pin`, `log`, and two style messages, `live` and `commit`. Commands from the host: `setHover`, `select`, `pin`, `setZoom`, `setLayers`, `scrollTo`, `navigate`, `setTool`, `setPaused` and an `init` that carries the frame id, tool, zoom and viewport height. A `Ref` holds the file, the 1-based line and column of the opening tag, the tag, the rendered text, and optionally the component instance, the usage chain, a copy index and a CSS selector fallback.

Two details show care. The first is how the bridge gets into the page. A plain Vite and Svelte app has an `index.html`, so the plugin adds a module script through `transformIndexHtml`. SvelteKit has no such hook, so entry components (`+layout`, `+page`, `+error`, `App.svelte`) receive a module-level `import 'virtual:surface-bridge'`, also in memory only. The bridge does nothing outside an iframe.

The second is how the protocol stays in step with its source. `src/contract.ts` is a self-contained mirror of contracts that were defined in another project ("upstream" in the file's own words), kept as parse-only copies under `reference/`. A test, `contract-sync.test.ts`, loads both with the TypeScript compiler API, prints each mirrored declaration with comments removed and whitespace normalised, and requires them to be identical, allowing exactly one declared extension (`MARK_ATTR.fsc`). Seventeen tests pass. This is the technique from the docs-from-the-AST guide in this series, pointed at a wire format: when two files must agree, compare their syntax trees and fail the build on a difference.

[Amrit: please say what the upstream scaffold is that contract.ts mirrors, who maintains it, and whether the mirrored files may be republished with this package.]

## The edit engine: byte ranges chosen by the AST

The engine takes a source string, a Svelte compiler, a target (`line`, `col`) and an edit, and returns the new source plus a label. The mechanism is `magic-string` over positions that the AST supplies. The AST decides where; the string library changes only those bytes. The operations cover the common design gestures: `setText`, `setClasses`, `setAttr`, `setProp`, `setTag`, `patchStyle`, `setPrefixedClasses`, `setStateClasses`, `setVariantClasses`, `insert` (with imports), `move`, `duplicate` and `remove`, plus whole-component edits that add or remove a `variant` prop and wire `data-variant` through the component's top elements.

The engine's most interesting behaviour is refusal. It edits what the source says and declines to edit what the source computes. On the demo component, `setText` against `<p>{title}</p>` fails:

```
dynamic | This comes from a variable or expression, not written text; edit it where it is defined.
```

A `setText` with an `expect` field that no longer matches the file fails with `mismatch`: "The text in the code doesn't match the preview." The `expect` guard handles the race where the file changed between the click and the edit. The README adds the remaining rules: `setClasses` touches static class text only, a result that would not parse is not written, and dynamic `style={...}` is refused. The error codes are `dynamic`, `mismatch`, `not-found`, `unsupported`, `no-parse` and `invalid`. A refusal with a reason sends the user to the right place, here to the component that defines `title`, through the `fsi` mark that names the component instance. The tool teaches the user where the text lives.

### Measured on 1,795 real edits

To see what the engine does at scale, I picked up to six marked elements per file across the 400-component corpus and applied `setClasses` adding one class to each, 1,795 attempts in all.

Of these, 1,776 succeeded and every one of them changed exactly one line of the file. The largest change was 17 bytes and the median 9. Nineteen attempts were refused with the code `dynamic`, which is 1.1 percent: elements whose class attribute comes from an expression. Latency, including parsing the whole file each time, had a median of 1.0 millisecond and a 95th percentile of 2.6 milliseconds. The edit engine is fast enough to run on every pointer movement of a resize drag, which is how the style gestures use it: `live` patches preview in the frame without writing, and one `commit` patch writes the final value.

## Why bytes beat regeneration

The same corpus answers the other half of the question. For each of the 400 files I parsed with Svelte's compiler and printed with Svelte's `print`, applying no edit. Not one of the 400 files came back unchanged. Across all of them, 12,327 of 65,519 lines differed, 18.8 percent, from a transform that was meant to change nothing.

The comparison deserves fairness. `print` is a young feature of the compiler, and its output follows Svelte's formatting conventions, which a project using different conventions will see as churn. A mature formatter such as Prettier would produce different but comparable churn on files that no one has formatted with it. The point survives either way. A printer has to choose a layout for every node, and the file's existing layout is information that the AST does not hold: where the author put line breaks, how they aligned attributes, which comments sit where, how long they let lines run. A generator discards that information, and a diff then reports its disappearance as change.

Four properties follow from editing bytes. The diff stays reviewable, since the change is the designer's intent and nothing else. Comments and formatting survive, which matters because comments in a Svelte file often carry the reasons for code. Edits compose with a developer's uncommitted work, because untouched regions are untouched. And the failure mode is safe: when the edit cannot be expressed as a small range change, the engine refuses with a reason and leaves the file alone, where a regenerating tool would cheerfully rewrite something it did not understand.

Regeneration has real strengths, and the engine keeps them where they belong. Creating a new element, duplicating a block or moving a node needs a printed fragment, and `insert`, `duplicate` and `move` write one, but they splice it into the existing text at a computed offset and reparse the result. Only the new bytes are generated. The old ones stay.

## Closing the loop with drafts and hot reload

After an edit the file must change and the page must update, and the tool offers two modes. In the direct mode the bytes change on disk and the dev server's hot reload re-renders the frame; the end-to-end test "click mark → edit → the right bytes change on disk; page re-renders" does exactly that against a real SvelteKit dev server in 563 milliseconds. In the editor app, every edit is an in-memory draft instead. The `Drafts` class holds unsaved contents, the Vite plugin loads them through an overlay (a local HTTP endpoint with a token, plus a `POST /__surface/overlay-changed` notification to the dev server), and the disk changes only on Save. One undo and redo history spans every drafted file, typed edits coalesce within four seconds, and the class refuses files above 2 MB or containing NUL bytes. A conflict is flagged when the file on disk changed under a draft.

Drafts make the design tool safe to experiment in. A designer can try ten variations and discard nine without touching git status.

I ran the library's tests in a scratch install of Svelte 5.57.2: edit, marks, bridge, contract-sync and style-variants gave 90 passing tests, and the orchestrator, CLI, Vite-plus-Svelte and end-to-end files gave 17 more. I did not run the drafts tests, which sit in the app folder I had not copied, or the Svelte 4 live test.

## The other approach: monocode

`monocode` pursues the same goal with different mechanics. Its README names the aim, "the vision of a code to design to code seamless journey, with a few approaches", and it separates two routes on purpose. The root page adapts Web Maker's editor shell and CSS hot swap. The `/canvas` route, marked as under build, computes positions and sizes from code to render on a canvas and export back out.

The root route compiles the component in a worker (`parse`, prop extraction, `compile` with `css: 'external'`), mounts it in an iframe and treats the scoped CSS as a string it controls. Inspector overrides go into a second stylesheet, `#inspector-overrides`, rooted at the preview anchor so that id specificity beats the component's own selectors. Swapping a stylesheet restyles instantly and keeps the mounted component, and its state, alive. An element pick records an index path from the anchor (`:nth-child` chains) and re-resolves it after every render, since renders replace the nodes. The "→ source" action folds the overrides into the component's style block between marker comments, wrapped in `:global(...)`, and the fold is idempotent.

The two designs answer different questions, and the comparison shows when each fits.

| | svelte-surface | monocode (root route) |
|---|---|---|
| Runs | the project's own dev server | an in-browser compile and a static preview |
| Element identity | source mark `file:line:col` | index path from an anchor |
| Style change | byte edit to Tailwind class or inline style | override rule in a second stylesheet |
| Commit to source | each gesture is an edit | one fold into the style block |
| Works offline | yes | the preview imports Svelte from esm.sh, so no |
| Source line for an element | direct | not wired, since `compile({ sourcemap: true })` throws without a preprocessor chain |

The README's own "toolchain gotchas" section records what the author learned, and two items repay attention. Compile sourcemaps throw without a preprocessor sourcemap chain, which is the exact gap the marks plugin fills with no sourcemap involved. And the preview's import map must match the `svelte` devDependency exactly, because the compiled component imports `svelte/internal/client`, a coupling the marks approach avoids by compiling inside the project's own toolchain.

Monocode's strength is speed of feedback with no project to run: change a style value and see it at once, in a component pasted into an editor. `svelte-surface` serves a different job, editing a real project's source with real routing, layouts, data loading and component trees. The monorepo has both because they answer different needs, and the README's instruction to keep the routes separate reflects that.

The third project named for this review, `svelte-design-studio`, has a README that is the stock `sv` template and no code that touches marks, bridges or edits that I could find in `src`. If it holds a design of the shell around these ideas, the note on what it contributes is for its owner to supply.

[Amrit: please say what svelte-design-studio is meant to contribute to this loop, so this review can describe its role correctly or drop it from the sources.]

## Known limits

The project's own list is candid. Svelte 4 with `lang="ts"` cannot be parsed by the Svelte 4 compiler, so the plugin blanks script bodies with spaces for the parse only, keeping offsets exact, and reads props with a regular expression, which misses declarations such as `export let a, b`. Variants are authored with Tailwind's `data-[variant=x]:` classes, so plain-CSS variants are not written. The bridge has no free-canvas move or drag, and pins are placed as fractions of the document because the protocol's `PinSpec` carries no reference.

My measurements add two. About one element in ninety has a class attribute the engine will refuse, and a designer working on a component library full of `class={...}` expressions will meet the refusals often. The better answer is in the refusal itself, the `fsi` mark that names where to edit, and a host UI that follows it automatically deserves a test of its own. And the corpus check validates the position of each mark, not the behaviour of each edit in a rendered page, which the 8 end-to-end tests exercise on fixtures only.

## What to take from it

Mark the rendered output with locations produced by the project's own compiler, and keep every insertion on its line. Treat the wire format as a contract and compare syntax trees to keep two copies identical. Express each design gesture as a small named edit, refuse the ones that the source does not state literally, and say where the user should go instead. Keep drafts in memory until the user says save. And measure the alternative: 18.8 percent of the lines in a corpus of real components change when a compiler prints them back, and a one-line edit changes one.
