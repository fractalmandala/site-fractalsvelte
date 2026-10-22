---
title: "Fractal panels as an editor paradigm"
dek: "One layout tree in which files, terminals, git and the debugger are all panes you can split, drag, park or float, with a camera that zooms between groups. What the model is, what it costs inside a real editor, and how it behaves when I run it: 99 passing tests, 13,061 randomised operations with no broken invariant, and a clear limit on how many panes a screen can hold."
kind: Review
projects: fracoder, modular, trellis-svelte (with modular-svelte)
status: fracoder/crates/fractal - 7,535 lines of Rust, built and tested standalone in a sandbox (99 of 99 pass); GPUI front end and the macOS visual tests not run; modular - the same crate packaged for other GPUI apps; trellis-svelte - an adapter over a licensed JavaScript core, tests not run (native toolchain mismatch).
date: 2026-10-21
---

# Fractal panels as an editor paradigm

Most editors give you a fixed set of places and ask you to put things in them. There is a left sidebar, a bottom panel, sometimes a right sidebar, and a centre where the files live. Each place has its own rules. The terminal is a bottom panel until you drag it into the centre, where it becomes something else. The project tree is a sidebar until you want two of them. A debugger has its own layout that appears when it runs. The chrome is a small number of slots, and every feature has to be coaxed into one.

Fracoder is built on a different premise, stated in its README: "Every view (files, terminals, the project tree, search, git, the debugger) lives in one zoomable layout of panels, modelled on fractal panels: split anything, drag any tab anywhere, float or hide panels, and move the camera between groups of panels instead of juggling docks." There are no slots. There is a tree, and everything is a node in it.

This essay looks at that idea as a design for an editor. I read the model, built the Rust crate that holds it on its own in a sandbox, ran its 99 tests, drove it with thirteen thousand random operations, and measured how it behaves as panes multiply. I could not run the GPUI front end, which needs macOS, so everything below about drawing and clicking comes from the project's own notes and tests rather than from my own eyes.

## Where the model comes from

The idea has a lineage that the project's papers state plainly. Fracoder's plan document names its source of truth: "the **complete** fractal-panel model of trellisui.com", the documentation of Trellis, a JavaScript workspace library by Dan Fessler with a public repository and a published core package, `@danfessler/trellis`, at version 0.3.0. The plan maps each Trellis noun to a native one. A Trellis view becomes a Zed `Item`, a Trellis panel becomes a Zed `Pane`, the stage stays the stage, and "localStorage persistence" becomes a SQLite table holding the layout as JSON.

The model then went into a pure Rust crate, `fractal`, chosen for a reason the plan gives in one sentence: it "owns the layout document, the geometry, the drop-target hit-testing, the navigation/camera maths and the placement rules", with no GPUI dependency, "which makes the whole Trellis behaviour fast and exhaustively unit-testable". Its manifest bears that out. The crate depends on `anyhow`, `serde` and `serde_json` and on nothing else, and the rest of the workspace sees it through a facade.

From there the same code travelled two ways. A package called `modular` carries the crate unchanged for use in other GPUI apps: of the seven core files I compared, six are byte-identical to Fracoder's, and the seventh, `ops.rs`, differs in 12 lines. Another package, `modular-svelte`, reimplements the model in Svelte 5 runes, 3,463 lines under an MIT licence, whose description says it has no imperative DOM engine and renders the layout as a recursive `$state` tree. A third, `trellis-svelte`, goes back to the source: a 1,165-line adapter that mounts the real Trellis core inside Svelte, on the core's own non-commercial licence, which requires a sponsorship or an enterprise licence for commercial use.

One idea, then, in four bodies: the original in JavaScript, a Rust model, a Svelte model, and a Svelte shell around the original.

[Amrit: the Rust crate and `modular-svelte` implement behaviour specified from Trellis's published documentation, and the core package is under a licence that restricts commercial use. I did not compare source text, and a reimplementation from a public spec may be perfectly clean. But `fractal` is GPL-3.0-or-later and `modular-svelte` is MIT, so it is worth writing down in each README how the code was derived and from what. Is that something you want me to draft?]

## What the model holds

The whole layout lives in one `LayoutDocument`: a root tree of splits and panels, a list of floating panels, a list of hidden ones, a map of views, a navigation record, and an id counter. Every part serialises to JSON and back, which I checked below.

A **view** is one open thing, identified by a type key and parameters: a file path, a terminal, a git panel. A **panel** (the project's own vocabulary file asks for the word "pane" and gives the reason, since panel and pane were colliding) holds an ordered list of views as tabs and has a selected one. A **split** has an axis and weights for its children. The root of the tree may contain one **stage**, the place where files and terminals open by default and which never collapses.

Where a pane lives is its **region**, and there are four.

| Region | Meaning |
|---|---|
| Stage | the central group, where editors open |
| Side | docked beside the stage, wherever the tree puts it |
| Floating | a free rectangle with its own layer and order |
| Hidden | parked: alive and mounted, not drawn |

Hidden is the region that carries the unusual idea. A parked pane stays alive. It keeps its state and sits as a card in a **deck** on the footer, with a **return anchor** recording where it came from: beside a neighbour on an edge with a share of its space, into a panel at an index, back to the stage, floating at a rectangle, or at the root. Clicking the card sends it home. The same mechanism is what makes a layout survive a bad afternoon: close the debugger for ten minutes and the debugger is in the footer, where it was.

Pinning adds a fifth rule rather than a region. A pinned pane keeps its rectangle, closed siblings hand their space to the nearest unpinned neighbour, seams beside it refuse to resize, and it refuses to move, float, close or park. The project's log lists which operations pinning blocks: move, float, close and park.

Placement is governed by **view type rules**: where a kind of view may open (stage, tab, side, float, beside a target), whether only one may exist, its minimum size, how it scales when squeezed, and whether it receives gestures. A new kind of thing in the editor is a type key plus these rules, and the open command resolves a chain: the type's rule, then the stage, then a tab in the focused panel, then the side, falling back through float and beside-the-whole-layout when a placement is disallowed.

## The camera

The unusual word in the README is "zoomable". The layout is a tree, and the tree has levels: the whole workspace, a group of panes, a single pane. The camera frames one of those levels, and the commands move it between them. `step_in` frames the group or pane toward a target, `step_out` goes to the parent group, `toggle_overview` shows everything, `toggle_maximize` frames one pane and remembers where you were, and `back` and `forward` walk a history of framings. Named framings can be saved and recalled.

I ran these on a 6-column, 4-row grid of 24 panes in a 1920 by 1080 viewport.

| Step | Frame | Layout world | Panes on screen |
|---|---|---|---|
| start | overview | 1920 x 1080 | 24 |
| step in toward the first pane | one column | 11,500 x 1,080 | 8 |
| step in again | one pane | 11,500 x 4,308 | 2 |
| step out | one column | 11,500 x 1,080 | 8 |
| back | one pane | 11,500 x 4,308 | 2 |

When a group is framed, the world grows to the size the whole layout would need if the framed group got the full viewport, and the camera looks at the part that matters. The history after those four moves holds four entries with the cursor on the last, and `back` returned to the earlier framing exactly. Maximising a pane that is already framed steps out instead, which matches the behaviour its comment documents.

Two navigation modes decide what the camera does to content. In the default, **Focus**, the layout fits the viewport and content below its minimum size is laid out at the minimum and drawn scaled down. In **Free**, content keeps a larger minimum (480 by 320) and the camera pans over a world bigger than the screen. On the same grid in Free mode, the overview shows 24 panes at an average scale of 0.66, and none at full size. A framed column shows 8 at 0.83, and a single framed pane shows 2 at full size. Zoom in this model is a way to trade breadth for legibility, and the camera is the dial.

## What the model survives

A layout engine breaks at its edges: the operation order nobody tried, the document that does not round-trip, the pane that vanishes. The crate's own test file is long (2,079 lines, 99 tests including one that times 200 panels), and I built the crate standalone, outside the editor, and ran it. All 99 pass. That matches the project's log, which states 99, and differs from an earlier progress note that says 88, so the number moved as the work did.

I wrote a randomised check on top of that. It starts from a small IDE-shaped layout (a tool column on the left, a stage with two editor tabs, two panels on the right), then applies random operations: move a pane beside another, move a view into a tab strip or beside a pane, close a view, close a pane, hide, restore, float, step in or out, maximise, and toggle a pin. After every operation it checks six things: no view is duplicated or lost except those deliberately closed; the document needs no repair when sanitised; it round-trips through JSON to an equal document; no two docked panes overlap by more than a pixel in the computed geometry; the geometry has a rectangle for every docked pane; and an operation that returns an error leaves the document byte-for-byte unchanged.

| Operation | Accepted | Rejected |
|---|---|---|
| move pane beside another | 575 | 643 |
| move view into a tab strip | 716 | 458 |
| move view beside a pane | 561 | 621 |
| close view | 1,109 | 0 |
| close pane | 779 | 431 |
| hide (park) | 613 | 581 |
| restore | 1,133 | 49 |
| float | 652 | 596 |
| step in or out | 1,177 | 0 |
| maximise | 1,211 | 0 |
| pin toggle | 1,156 | 0 |

That is 300 seeds of up to 150 steps, 13,061 operations in all, 9,682 accepted and 3,379 rejected, and zero violations of any invariant. The rejections are expected: pinned panes refuse moving, floating, closing and parking by design, and other placements are refused by the type rules. I did not classify each refusal by cause. The check that a failed operation leaves no trace carries the weight here, since a layout that half-applies a move and then reports failure is the usual way these systems corrupt a user's arrangement.

## The limit of the surface

A pane needs a tab bar and some content, and the metrics set the floor: a minimum width of 80, a tab bar of 34, and 24 of content, so 58 pixels in height. Below 160 by 64 on screen a pane is drawn as a frame and an icon and shows no content. That puts a ceiling on how many panes a screen can show as more than icons.

| Viewport | Largest uniform grid with no pane reduced to a frame | Panes | Each pane |
|---|---|---|---|
| 1440 x 900 | 8 x 13 | 104 | 176 x 65 |
| 1920 x 1080 | 11 x 15 | 165 | 170 x 68 |
| 2560 x 1440 | 15 x 21 | 315 | 166 x 64 |

Those numbers describe the model's limit and carry no recommendation. A pane 68 pixels tall has a tab bar and a sliver of text, and a person arranging a day's work needs a handful, not a hundred and sixty-five. The useful reading is that the limit sits far above any reasonable use, and the model degrades by scaling and then by dropping to frames, not by failing.

Cost per layout rises smoothly with the count. In a release build on the sandbox's CPU:

| Panes | Time per layout |
|---|---|
| 4 | 2.6 µs |
| 16 | 9.2 µs |
| 100 | 82.8 µs |
| 200 | 243 µs |
| 1,000 | 2.26 ms |
| 5,000 | 51.3 ms |

The project's own test asks for 200 panes in under 2 ms, and the measured 243 µs clears it by eight times. A layout is recomputed on resize and while the camera moves, and a working layout of a few dozen panes costs a few tens of microseconds at most. At five thousand panes the pass takes 51 ms, which would drop frames, though no human arranges five thousand panes.

## What it costs inside a real editor

A layout model is cheap. Hosting it inside an editor that was designed around docks is where the bill arrives. The plan chose the cheapest integration it could find: keep Zed's `Pane` as the Trellis panel and Zed's `Item` as the Trellis view, and make `PaneGroup` "a thin facade over `fractal::LayoutDocument`, so the roughly 17k lines that call its API keep compiling". Then docks were deleted, and every dock panel became a view through a `PanelItem` wrapper.

The surrounding code is larger than the model. Fracoder's `workspace` crate is 50,081 lines in its top-level source files. The files that carry the layout are `fractal_element.rs` (1,079 lines, the element that paints the document), `fractal_interaction.rs` (943), `fractal_layout.rs` (863), `panel_item.rs` (250), `view_types.rs` (170) and `park_deck.rs` (102), with `fractal_interaction_tests.rs` (453 lines, 12 tests) beside them. That is 3,860 lines of integration against 7,535 lines of model, and the model wins on size. What the integration code cannot hide is how much the host expected to own the layout. The implementation log records the incidents.

The park deck first went in as a strip painted by hand along the stage's bottom edge. It rendered, and no card ever received a click, in either test harness. Moving the deck into the footer, as an ordinary status-bar item, fixed it, and the log's explanation is the lesson: a normal element in the tree buys hit-testing that a hand-painted one has to rebuild. Likewise, wrapping the tab bar's drop target in a right-click helper broke drag and drop, so the header menu uses an older, state-stored menu pattern. And the plan needed one primitive GPUI lacks, a scale transform for a subtree, to draw content below its minimum size and to animate the camera.

Every one of these is the same cost seen from different sides. A paradigm that treats the whole window as a document needs the framework to treat the window as one, and a toolkit built around nested widgets pushes back.

## Where the notes have fallen behind the code

The project keeps a vocabulary file whose first rule is that every noun appears once. It is a good file, and in three places it lags the code.

Its entry on framing says the navigation history "is meant to be the back/forward list of framings; nothing writes it yet". The code writes it: `apply_frame` pushes each new framing, truncates a forward branch, and moves a cursor, and my four-step run above recorded and replayed it. The workspace exposes `fractal_go_back`, and the macOS keymap binds `alt-left` to `workspace::FramingBack` in one context, and the README's key table lists the same pair.

Its note on `TabbarMode` says the enum is defined and never read. The pane reads it: `active_tabbar_mode` maps the global header setting onto `Always` or `Auto` in `pane.rs`.

Its note on tiles holds up. `compute` can collapse a nested group smaller than 48 pixels into a single outlined tile, the crate's tests cover it, and the workspace never draws it, since a search of the `workspace` sources for `tiles`, `in_tile` and `GroupTile` finds nothing. In none of my grids did a tile appear either, because a tile needs a nested group whose parts are all tiny on screen, and a column of fifty panes is wide enough to stay a group. The zoomed-out map the vocabulary file describes is a plan that the model has made room for.

[Amrit: should I bring `vocabulary.md` up to date? Two of its three "unfinished" claims are now false, and a future agent that reads it will route around working features. I left it alone because it is project documentation you own.]

## Against conventional chrome

An editor with docks puts a handful of named containers around a centre. As far as I know, Zed has three of them (left, right and bottom) with one panel visible in each at a time, and VS Code has a primary sidebar, a secondary sidebar and a bottom panel, with an activity bar choosing among views. The arrangement has virtues. It is learnable in a minute, it never leaves a panel somewhere you cannot find, and "where is the terminal" has one answer per layout.

The fractal model gives that up for composition. Because anything can sit in any split, the arrangement a person builds for one task need not resemble the one for another, and the saved framings and the deck make the switch cheap. Because the camera moves between groups, a large arrangement can be navigated without shrinking it. And because every pane obeys the same rules, a new feature costs a type key rather than a new place to live: the integration crate added for agents in the project plan is described as views registered the ordinary way.

The price is a vocabulary the user has to learn (split, park, pin, frame, step in) and the loss of the default. A dock is a place you know exists. A fractal layout has whatever you made, and an empty window is a blank canvas that must be arranged before it is useful. The README's answer is a handful of keys that never move: `shift-escape` to maximise or restore, `F6` for the next pane, `Alt-Up` for the overview, and a right-click on any header for Close, Pin, Park and Split. Whether that is enough remains something I could not test without the front end.

## What to take from it

The paradigm is a layout tree with four regions, a camera that frames levels of the tree, and a deck that holds what you put away. The model that carries it is small (7,535 lines, three dependencies), exact (99 tests pass, and 13,061 random operations broke no invariant, including the one that matters most: a refused operation changes nothing), and fast (a 100-pane layout in 83 µs). The expensive part is the editor around it. The layout work in `workspace` runs to 3,860 lines because a framework built for docks keeps expecting them, and the incidents in the log, from clicks that never arrived to drag targets that stopped working, all trace to the same root.

The idea has already been carried to a second framework in two ways, by a Svelte reimplementation and by an adapter over the original. That portability is the best evidence that the model is separable from its first host. Whether a person wants an editor in which anything can go anywhere is a question for the person, but if the answer is yes, the dock was always a special case of this tree.

[Amrit: the front end is where the paradigm either works or does not, and I could not run it. If you record a short screen capture of the park deck, a step-in and a drag-to-split in Fracoder, I can add what it shows to this essay.]
