---
title: "A dockable workspace in pure Svelte 5: the layout as a $state tree"
dek: "Splits, tab panels, floating and hidden panels, built by rendering one serialisable tree recursively. Mounting the library's own demo under jsdom shows which half of the design the tests reach and which half they miss."
kind: Guide
projects: modular-svelte (modules), trellis-svelte (packages), sveltefractalshori (packages, HorizonLayout)
status: modular-svelte - module, v0.1.0, MIT, no README, 21 unit tests; trellis-svelte - mirror of DanFessler/trellis Svelte adapter, v0.1.0, three-tier licence; sveltefractalshori - horizon-layout v1.0.4, MIT
date: 2026-10-21
---

# A dockable workspace in pure Svelte 5: the layout as a $state tree

`npx vitest run` in `modular-svelte` finishes in 271 milliseconds and prints three green lines: `declare.test.ts (5 tests)`, `document.test.ts (7 tests)`, `workspace.test.ts (9 tests)`. Twenty-one tests, all passing. Mount the package's own demo under jsdom, using Svelte's `mount`, and the page that comes out says `Nothing here yet.` The demo declares a split with a sidebar and a stage, a floating tools panel and an editor view type. None of it appears.

Both facts are true at once, and the distance between them is the subject of this guide. A dockable workspace has two halves. One half is a document: a tree of splits and tab groups that can be copied, saved, repaired and compared, and that never touches the DOM. The other half is the wiring that turns the document into pixels and turns pixels back into document edits. The first half is easy to test and `modular-svelte` tests it well. The second half lives inside Svelte's component lifecycle, and that is where this library's two real defects sit. We will build the design from the ground up, compare it with the two other docking libraries in the monorepo, and then take the defects apart, because they teach more about runes than the working parts do.

## The document

The whole workspace is one value. `src/document.ts` defines it as `LayoutDocument`: a `schema: 1` marker, an optional `version` that the host application owns, a `root` node, an array of `floating` panels, an array of `hidden` panels, and a `views` record that maps a view id to `{ type, params?, title? }`. The record is the interesting choice. Panels never hold views; they hold view ids. A tab group is `{ kind: "panel", id, views: string[], selected: string }`, and `selected` is an id as well, because ids survive reordering and indices do not.

The tree has three node kinds. A `SplitNode` carries an `axis` (`"x"` for a row, `"y"` for a column), a `weights` array and a `children` array. A `PanelNode` is a tab group. A `StageNode` is the primary region, a wrapper that holds at most one split or panel and that is the default destination for newly opened views. Everything else a docking tool needs is a variation on where these three sit. A floating panel is a `PanelNode` plus a rectangle expressed as fractions of its container, a z-order and a layer. A hidden panel is a `PanelNode` plus a `RestoreTarget`, which records where it goes back to:

```ts
export type RestoreTarget =
  | { kind: "floating"; rect: Rect; layer: FloatingLayer }
  | { kind: "docked"; beside: string; edge: Edge; share: number }
  | { kind: "tab"; panel: string };
```

Hiding a panel therefore costs nothing in memory of intent. The document remembers whether the panel was floating, docked beside a neighbour at a given edge and share, or a tab inside another group, and `restore(panelId)` replays that. A tool that stores only the visible tree has to guess on restore. This one reads the answer.

Because the document is plain data, three operations come for free. Persistence is `JSON.stringify`. Authoring an initial layout is a nested call to a small builder (`layout.split("x", [layout.panel(layout.view("notes")), layout.stage(layout.view("editor"))])`) that `createDocument` turns into nodes with generated ids. And repair is a pure function. `sanitize(input, isKnownType)` takes whatever came out of storage or a caller and returns a document that obeys the invariants: view records with unknown types are dropped, panels left with no views are removed, a split with one child collapses into that child, a split with none disappears, `selected` falls back to the first view when it points at nothing, weights are normalised to sum to one, floating rectangles are clamped to the unit square with a minimum size of two percent, and a hidden panel with no restore target gets a tab target of its own id. A layout saved by last month's build of your application, with a view type you have since deleted, loads without a crash and without a ghost tab.

That list of repairs also tells you what the author feared. Docking state is edited by users through drags, and by code through `open`, `float` and `hide`, and it is saved across versions of the host app. Every one of those paths can leave a tree that looks valid and is not, so the invariants live in one function that every inbound document passes through. `adopt()` in the model calls it. A controlled document from a parent component calls it. A document read from `localStorage` calls it. One door, one set of rules.

## Rendering a tree by calling yourself

With the document settled, rendering is short. `NodeView.svelte` is 148 lines and takes a single prop, `node`. A panel node renders a `PanelView`. A stage renders its backdrop, then a nested `NodeView` for its child, or its empty state when it has none. A split renders a flex container, and inside it, for each child, a wrapper whose `flex-grow` is the child's weight, followed by a divider between neighbours:

```svelte
{#each node.children as child, i (child.id)}
  <div class="modular-split-child" style:flex-grow={node.weights[i] ?? 1}>
    <NodeView node={child} />
  </div>
  {#if i < node.children.length - 1}
    <div class="modular-divider" role="separator" tabindex="0"
         aria-valuenow={Math.round((node.weights[i] ?? 0) * 100)}
         onpointerdown={(e) => startResize(e, node.id, i)}
         onkeydown={(e) => keyResize(e, node.id, i)}></div>
  {/if}
{/each}
```

The component imports itself. Svelte 5 allows that, and a tree structure asks for it. The keyed `each` on `child.id` matters more than it looks: when a panel moves from one split to another, the keyed block lets Svelte treat the node as the same node, and it matters again because the view content inside a panel is expensive to rebuild. The model comment states the policy plainly: view content stays mounted while its panel exists, unselected tabs and views in hidden panels are kept alive with `hidden` rendering, and `close()` is the only operation that destroys a view. Switch tabs, hide a panel, restore it, and the editor's scroll position and the terminal's scrollback are still there.

Sizing deserves a sentence. Weights are fractions, the flex container does the arithmetic, and no pixel value is ever stored. A document saved on a laptop restores sensibly on a wide monitor because it never knew the screen.

The divider is where `$state` earns its place. During a drag, `startResize` captures the pointer, computes a delta as a fraction of the split's measured size, clamps both neighbours to a five percent minimum, and writes the result straight into `split.weights`. Because `split` is a node inside deep `$state`, the write is a mutation of reactive data, `flex-grow` updates on the next flush, and the layout follows the pointer with no imperative style-setting at all. When the pointer is released, `model.commit()` runs. The comment in the source names the distinction: the live update reflows the layout, and the committed document, the one that persistence and `onDocumentChange` observe, is written once per drag, on release. The keyboard path is the same arithmetic with arrow keys at one percent and shift-arrow at five, Home and End to the minimum, and `aria-valuenow` reporting the share. The divider is a focusable `role="separator"`, which gives keyboard and screen-reader users the same resize that the pointer has.

## Operations as tree surgery

The model, `WorkspaceModel` in `workspace-model.svelte.ts`, is 890 lines. It holds `doc = $state<LayoutDocument>(...)`, two more `$state` fields for the focused panel and view, and a handful of private maps for view types, per-view runtime data and close guards. Everything else is methods, and nearly every method is tree surgery followed by `#changed()`.

`float(panel)` detaches the panel from the tree, appends it to `doc.floating` with a rectangle of fifteen percent from the left and twelve from the top and a z one above the highest, and focuses it. `dock(panel, target)` does the reverse, with three target shapes: beside another node at an edge with a share, into another panel as extra tabs, or to the stage. `hide` moves a panel to `doc.hidden` and computes its `RestoreTarget` from where it was. `toggleDock` picks between float, dock and restore from the panel's current region. `open(type, options)` resolves a placement (stage, side or floating), honours singleton types by revealing the existing view, and focuses the result. `run(command)` handles the keyboard commands, with `DEFAULT_KEYMAP` binding F6 to next panel and `Mod+Alt+]` to next tab.

`#changed()` is four lines: prune view records that no panel references, emit a change event, notify subscribers. The subscriber list exists for callers outside Svelte. Inside Svelte nothing subscribes to anything, and that is the point of the design. The class comment says it directly: components render the document and call the model's methods; there is no subscribe-and-snapshot bridge and no imperative DOM engine.

The trade is easy to state. Methods mutate the tree in place, which is cheap and reads naturally (`doc.floating.push(...)`), and reactivity falls out of `$state` proxies. In exchange, every mutation path has to remember to call `#changed()`, since the proxy tells Svelte that something changed and tells the host application nothing. The divider drag shows the seam: it mutates `weights` directly, outside any model method, and so it calls `model.commit()` by hand. Any new gesture that edits the tree directly inherits the same duty.

## Three ways to dock in this monorepo

`modular-svelte` is the third docking library in the repository, and comparing the three clarifies what the `$state` tree buys.

`packages/trellis-svelte` mirrors the Svelte adapter of Dan Fessler's Trellis (`@danfessler/trellis-svelte`, v0.1.0). Trellis keeps the layout in a framework-free core with its own DOM engine. The adapter's job is translation. `core-types.ts` opens with the reason: the core remounts a view's vanilla content whenever the identity of its `mount` function changes, so every function handed to the core must be stable across registrations, and the adapter builds a wrapper per type and field that calls whatever the registration holds now. Svelte snippets render in the adapter and stay out of the core definition. That machinery exists because two worlds meet. The core owns a DOM tree and Svelte owns a component tree, and the adapter keeps them from stepping on each other. The reward is an engine with a larger feature set: zooming, gestures, iframe hosting and scaling behaviours, which a first-pass `$state` renderer does not yet have.

`packages/sveltefractalshori` is the HorizonLayout library (`horizon-layout` v1.0.4 on npm, MIT). It sits between the two. There is no imperative engine; the layout is Svelte throughout. The state is a configuration object, `LayoutConfig`, with a `root` that is either a `SplitConfig` (direction, at least two views, and a `splitPoints` array with one fraction per gap) or a `TabGroupConfig` (a non-empty tuple of tab ids and an `activeTabIndex`). Content is separate: a `SvelteMap` of id to `View`, where a view is a title and a snippet. The config is a `$bindable` prop, so the parent owns the truth and HorizonLayout writes edits back through the binding. Its `utils.ts` has the same instinct as `sanitize`: `validateConfig`, `parseLayoutConfig`, `simplifyTabGroup` and `areConfigsEquivalent` keep any config coming in honest. Two features set it apart. It can pop a view out into a detached browser window, opening and closing windows as the `popouts` array changes, with a timestamped fallback for browsers that block the window. And its keyboard controls are a configurable table of shortcut-to-action entries for splits and tab groups. It models docked splits and tabs, and maximize. It does not model floating panels, hidden panels with restore targets, or a stage. The sizes tell the story: `HorizonLayout.svelte` alone is 800 lines.

Set side by side, the three make a spectrum. Trellis puts the layout in a separate engine and adapts it to Svelte. Horizon puts it in a plain config that Svelte components bind to. `modular-svelte` puts it in the reactive tree itself and gives that tree a larger vocabulary: stages, floating layers, hidden panels with restore targets, menus, a keymap and close guards. Each choice has a different failure surface. The engine approach fails at the seam between worlds. The config approach fails when two mutation paths disagree about who owns the config. The reactive-tree approach fails where reactivity meets the lifecycle, and that is where we go next.

## Where the design came from

The `$state` tree did not appear from nowhere. `modular-svelte/src/declare.ts`, the file that turns `<Split>`, `<Panel>`, `<Stage>` and `<View>` components into a layout spec, is a close relative of the same file in `trellis-svelte`. A whitespace-insensitive diff of the two runs to 44 lines in files of about 120. The differences are the import source (`./document` where Trellis imports from its core), the type of `params`, a trimmed comment or two, and the removal of references to "the React adapter". `state.svelte.ts` shares its `SnippetSlot` and `TypeSlot` classes, its slot names and most of its comments. The file names of the two packages line up one for one: `declare.ts`, `state.svelte.ts`, `hooks.svelte.ts`, `types.ts`, `Workspace.svelte`.

None of this is wrong. Keeping an API compatible with a proven library while replacing its engine is a sound way to build, and it gives `modular-svelte` a ready-made declarative surface. It does raise a question the repository cannot answer for itself. Trellis ships under a three-tier licence: free for non-commercial use, a GitHub Sponsorship for commercial use, an enterprise tier for teams over ten developers, copyright Dan Fessler 2026. `modular-svelte` declares MIT in its `package.json` and has no README and no attribution notice.

[Amrit: please say how modular-svelte relates to Trellis. If declare.ts and state.svelte.ts were adapted from the Trellis Svelte adapter, this guide should credit that, and the licence line on modular-svelte probably needs to reflect Trellis's terms rather than MIT. If the files share a shape because you wrote both from the same design, say so and I will record that instead.]

## What the 21 tests reach

The suite is honest about its scope. `document.test.ts` exercises the pure functions. `declare.test.ts` checks that declarations convert to specs. `workspace.test.ts` builds a `WorkspaceModel`, registers types, adopts a seeded document and runs operations: opening into the stage panel and focusing the new view, enforcing singletons by revealing the existing view, and so on. The model file ends in `.svelte.ts`, which the Svelte plugin compiles, so the `$state` fields work under plain Node with no DOM.

This arrangement has a strong property. Everything in the document and the model is covered without a browser, in a quarter of a second. It also has a boundary. No test constructs a `Workspace` component. `Workspace.svelte` is the one place where the model meets Svelte's lifecycle, and it holds the two behaviours that a user sees first: the declared layout appears, and the layout survives a reload.

## Mounting the component

To see both behaviours, I copied the source and tests into a scratch directory, installed Svelte 5.57.2, Vitest and jsdom, and wrote tests that mount components with Svelte's `mount`. The vitest config needs `resolve.conditions: ["browser"]`, otherwise Svelte resolves its server build and `mount` is unavailable.

The first probe mounted the repository's own `demo/App.svelte`. The result: zero panels, zero splits, zero stages in the DOM, and stored state of `{"schema":1,"root":null,"floating":[],"hidden":[],"views":{}}`. The visible text was the `<Empty>` snippet.

The cause is order. `Workspace.svelte` adopts its initial document inside `$effect.pre`, with a comment explaining that this runs after child initialisation and before first paint. The declarative children register their nodes while they initialise, inside `{@render children?.()}`. A second probe isolated the ordering with a parent and a child that each append to a log:

```
parent init > parent effect.pre > child init
```

In Svelte 5.57.2 a `$effect.pre` created during component initialisation runs at once, before the template, and so before the children that sit inside it. By the time the children call `collector("Panel").add(node)`, the workspace has already adopted an empty document, and nothing adopts again. The declarative API, which is the one the demo uses and the one a reader of the types would reach for first, produces an empty workspace. The imperative paths are unaffected: `defaultLayout`, a controlled `document` prop and `model.adopt()` all run with data already in hand. A third probe confirmed this by mounting a workspace with `defaultLayout={layout.split(...)}`. Two panels rendered.

The second defect appeared in the same probe. With the layout in place, I edited the model and read `localStorage` after each step:

```
float("n1")   -> model floating: 1   stored floating: 0
commit()      -> model weights [0.5, 0.5]
open("note")  -> model views: n1,e1,n2   stored views: n1,e1
```

The first write at startup lands. Nothing after it does. The persistence effect reads `JSON.stringify(doc)` to subscribe to every nested field, which is a reasonable trick for tracking a deep `$state` tree, and then checks `if (doc === lastEmitted) return`. The model mutates `doc` in place, so the reference never changes. Only `adopt()` assigns a new object. The effect re-runs on every edit, finds the same reference, and returns before it reaches `onDocumentChange` or `localStorage.setItem`. A user's second layout is never saved, and a host application that listens to `onDocumentChange` hears about the first document and then hears nothing.

Both defects share a cause: the unit tests pass because the logic they test is correct, and the bugs live in the thin layer between the logic and the framework. That layer is where runes behave differently from what the code's comments assume, and mounting is the only way to see it.

## Fixes, and a test that keeps them

I have not changed the library; the essay documents what the probes showed. The repairs are small, and I would expect them to hold, though I have not applied or run them.

For ordering, `Workspace.svelte` can move the adoption into a component that initialises after its siblings. Svelte initialises components in document order, so a trailing `<Adopt {decl} {model} />` placed after `{@render children?.()}` sees every declaration. Alternatively, a plain `$effect` (not `.pre`) runs after mount, at the cost of one empty frame that a `visibility: hidden` until `ready` would cover.

For persistence, compare content and not identity. Keep the last serialised string and skip only when the new string equals it:

```ts
let last = "";
$effect(() => {
  const value = JSON.stringify(model.doc);
  if (value === last) return;
  last = value;
  options.onDocumentChange?.(JSON.parse(value));
  if (options.storageKey) queueMicrotask(() => safeSet(key, value));
});
```

That pays one stringify per edit, which the current code already pays. It also means a divider drag would write on every pointer move, because the live `weights` update changes the string each frame. If that matters, gate the effect on a `dragging` flag that `commit()` clears, which restores the once-per-release behaviour the source comment promises. Either way the guard moves from "same object" to "same bytes".

The more valuable repair is the test. The two probes above are twenty lines each. Checked into `test/`, with jsdom and the browser condition in the Vitest config, they turn the demo into a regression suite: mount the demo and expect two panels; edit the model and expect the stored string to change. The package's own `package.json` already runs Vitest, so the cost is one dev dependency.

## The shape of the lesson

A dockable workspace is a document and a renderer, and `modular-svelte` draws that line cleanly. The document half has the property that makes layouts pleasant to build on: it is serialisable, repairable and testable in isolation, so persistence, migration and undo all reduce to operations on data. The renderer half is a recursive component and a few pointer handlers, which is about as small as a docking UI can be.

What the library lacks at v0.1.0 is the discipline of testing the seam where those halves meet. Trellis tests its seam by running a real engine behind an adapter with Playwright end-to-end coverage in the repository. Horizon keeps its seam small by making the config the only state. A `$state` tree removes the engine and the bridge, and it moves the seam into the lifecycle, where an `$effect.pre` that runs a few microseconds early changes what the user sees.

So the guide ends with a checklist the monorepo should adopt for every runes-based library. Mount the headline example. Edit something and read the persisted bytes. Compare references only when the code replaces references. Then write down which of the three docking designs the next dashboard will use, and know what it costs: an engine to adapt, a config to keep honest, or a tree whose lifecycle you have to watch.
