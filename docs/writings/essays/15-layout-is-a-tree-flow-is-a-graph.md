---
title: "Layout is a tree, flow is a graph: why diagram tools need two grammars"
dek: "Nesting boxes and wiring boxes are different relations with different invariants. studio-canvas keeps them in two documents, machines-ui gives the second one an engine, and unadi keeps only the first. Running all three shows what each split buys and where it leaks."
kind: Review
projects: studio-canvas (modules), machines-ui (packages), unadi (packages)
status: studio-canvas - Svelte 5 app on a vendored MIT router, no tests of its own, generator deterministic but drops row gaps in one common case (measured below); machines-ui - published component library, engine checks 198 and 144 pass in a scratch copy, router has a 237-line source of its own; unadi - v0.2.8 page builder, tree only.
date: 2026-10-21
---

# Layout is a tree, flow is a graph: why diagram tools need two grammars

The first version of studio-canvas let you draw a wire between any two shapes on a wireframe. The checkpoint file from the session that built it records what happened next in one line: "Connectors removed from layout entirely (user critique: wires belong to flowcharts)." The critique came from the "user" of that session, which I take to be you, and it had seen what a wire does to a wireframe. A wire says that one box leads to another. A wireframe says that one box contains another. Draw both on the same canvas and every box has two jobs, and every export has to decide which job it honours.

The rewrite that followed split the product into two documents inside one store. A **layout** is a tree whose only relation is containership. A **flow** is a graph whose only relation is sequence. This essay looks at that split in three codebases: studio-canvas, which made it explicit; machines-ui, whose workflow builder is a flow grammar with an engine attached; and unadi, a page builder that is a layout grammar and nothing else. I ran the code in each, and some of what follows is praise for the split and some is a list of places where it leaks.

## Two relations

Containership has a rule that sequence lacks: every box has at most one parent. Follow the parent links upward from any node and you reach the root in a finite number of steps, with no choices on the way. That single property lets a compiler work. The root becomes a component, each child becomes an element inside its parent, and the order of siblings falls out of position. Nothing is ever ambiguous about where an element goes.

Sequence allows anything. A node may have five outgoing edges and none incoming. It may point at itself. A group of nodes may form a loop, and loops are the whole point of a retry diagram. No compile step walks this structure into a single nested document, because there is no root to start from and no canonical order for siblings. What a graph needs is a router, something that decides where each wire runs on the plane so that wires do not pass through boxes or sit on top of one another.

The two relations ask for different machinery. Trees ask for a serializer. Graphs ask for a path finder. A tool that wants both has two options, and studio-canvas chose the cleaner one. Its README states it plainly: "wires and boxes have different grammars, so they are two different documents." The layout document nests shapes by dropping them into containers, with the smallest covering container winning the drop. The flow document connects shapes by Alt-dragging from one to another. The same measured JSON envelope carries both, with `connections` empty in one and populated in the other, and mode decides which half is live.

## The tree side: from boxes to Svelte

The layout compiler is `generate.ts`, 476 lines, and the comment at its head makes a promise that is easy to test: "the same document always produces the same bytes." I tested it. Two generations of the same document, one a structured clone of the other, produce identical text.

What the compiler does with the tree is more interesting than that. A container with the role `row` or `col` gets one flex axis and its children sorted along it. A `grid` gets a column count. An unnamed `Group` has no declared axis, so the compiler decides one from geometry. It sweeps the children by y and starts a new visual row whenever a child no longer overlaps every member of the current row. One row yields a flex row. Several rows yield a column of rows, with synthetic wrapper elements the author never drew (`card1-r1`, `card1-r2`, and so on). Padding comes from the distance between the container's edges and its children's extremes, snapped to a 4 px grid. Gap comes from the smallest spacing between consecutive children.

Here is what the compiler produced for the seed document in the README, a subscribe card with a headline, a line of copy, an email field, and two buttons side by side:

```html
<section class="card1">
  <div class="card1-r1"><p class="head">Headline</p></div>
  <div class="card1-r2"><p class="sub">Supporting copy sits here</p></div>
  <div class="card1-r3"><input class="field" type="text" placeholder="Email" /></div>
  <div class="card1-r4">
    <button class="cta" type="button">Subscribe</button>
    <button class="btn2" type="button">Cancel</button>
  </div>
</section>
```

with, in the style block:

```css
.wireframe .card1 { display: flex; flex-direction: column; padding: 24px 24px 56px 24px; }
.wireframe .card1-r4 { display: flex; flex-direction: row; gap: 60px; }
```

The nesting is right. The two buttons share a row and the row has the 60 px gap the author drew between them (776 to 836). The column has no gap at all.

### The missing gap

The authored card has 8 px between each of its lines. The generated column omits it, and the cause sits in two lines of `containerCss`. To compute the outer column's gap, it looks at the children of the card, which are the five shapes. It sorts them by y and measures the space between each consecutive pair. The pair formed by `cta` and `btn2`, which sit on the same line, has a gap of minus 40. The function snaps every gap with `Math.max(0, ...)`, takes the smallest, and gets zero. Zero means no gap declaration.

The behaviour is easy to confirm from outside. I generated the same card three ways and read the declaration for the container:

| Variant | Container declaration |
|---|---|
| As seeded (two buttons side by side) | `padding: 24px 24px 56px 24px` (no gap) |
| `btn2` moved to its own row below `cta` | `padding: 24px 24px 8px 24px; gap: 8px` |
| `btn2` deleted | `padding: 24px 24px 56px 24px; gap: 8px` |

A card's vertical rhythm disappears the moment any row of it holds two items. The fix is small: build the row boxes the compiler already builds for its wrappers, and measure the gaps between those. I made that change in a scratch copy, and the same document then yields `gap: 8px` in the container. I left the repository untouched.

### How close the output gets to the drawing

Declaring structure and spacing is a claim about what the generator infers. The question a designer asks is whether the page on screen resembles the canvas. I rendered the generated preview in headless Chromium and compared each element with the box that was authored, measured relative to the card's top-left corner.

| Element | Authored (x, y) w x h | Rendered, as shipped | Rendered, gap fixed |
|---|---|---|---|
| card | (0, 0) 388 x 260 | (0, 0) 672 x 204 | (0, 0) 672 x 228 |
| head | (24, 24) 340 x 32 | (24, 24) 58 x 21 | (24, 24) 58 x 21 |
| sub | (24, 64) 340 x 44 | (24, 45) 170 x 21 | (24, 53) 170 x 21 |
| field | (24, 116) 340 x 40 | (24, 66) 202 x 42 | (24, 82) 202 x 42 |
| cta | (24, 164) 140 x 40 | (24, 108) 90 x 40 | (24, 132) 90 x 40 |
| btn2 | (224, 164) 140 x 40 | (174, 108) 74 x 40 | (174, 132) 74 x 40 |

The left edges and the first line survive. Everything else drifts, because the compiler emits minimum heights for inputs, buttons and boxes, and emits no widths and no heights for anything else. Text takes its natural height. The card stretches to the page. The generator infers axes, order, gaps and padding, which is what its README says it infers ("flex axes, gaps, and padding inferred from geometry"), and leaves sizes to content, which is defensible for something that will become a responsive component. The mismatch to know about is that the on-canvas rectangle predicts little about the rendered one. A user who drew a 388 px card will see one that fills the viewport.

### How steady the inference is

A compiler that reads geometry should not change its mind when the geometry shifts by a pixel. The canvas snaps drags to a 4 px grid, so documents authored on the canvas sit on the lattice where the compiler's snapping is exact. Documents pasted into the JSON panel are another matter, since nothing there forces them onto the grid. I jittered every child's x and y by a random integer within a given bound, 500 trials per bound, and counted how many outputs differed from the unjittered one.

| Jitter bound | Outputs that change |
|---|---|
| 1 px | 38 of 500 (7.6%) |
| 2 px | 181 of 500 (36.2%) |
| 3 px | 420 of 500 (84.0%) |
| 4 px | 486 of 500 (97.2%) |

Small errors produce different output often. A gap of 10 px rounds to 12 and a gap of 9 rounds to 8, and row clustering flips when two boxes begin to overlap. For canvas-authored documents this stays invisible. For documents that come from anywhere else (a screenshot-to-wireframe model, another tool's export, hand edits), the tree grammar benefits from a normalization pass on the way in, and the cheapest one is snapping the whole input to the grid before compiling.

One small thing about the source: `GAP_TOL = 24` is declared and never read, and the header comment still describes clustering with a 24-unit tolerance. The code uses the overlap rule, whose own comment explains why a tolerance chain-merges wireframe rows. The constant and the sentence are leftovers from the earlier design.

## The graph side: from boxes and wires to Mermaid

The flow compiler is `generateMermaid`, about forty lines. It writes a `flowchart TD`, one line per node with a quoted label, one line per edge, per-node fills as `classDef`, and a warning for nodes with no edges. It writes no coordinates. The comment above it names the symmetry: a wireframe's geometry is its meaning, and a flowchart's meaning is "nodes + sequence + labels", so geometry stays home and the renderer routes.

The principle holds up against the seed. Five nodes, four edges, two with labels. I rendered the output with `mmdc` and it produced a diagram on the first try.

The exporter's weak spot is the boundary between the app's identifiers and Mermaid's. Ids in the app become Mermaid ids after one mangling step that replaces anything outside `[A-Za-z0-9_]` with an underscore, and the id validator in `renameId` accepts letters, digits, hyphens and underscores. Three consequences, each tested by rendering the exported text:

A pair of nodes named `a-b` and `a_b` can coexist in the app and become the same Mermaid id. The exported file declares `a_b` twice, and the renderer draws one node, labelled with the second label. The first node and its label disappear without a warning.

A node whose id is `end` breaks the whole diagram. `end` is a keyword that closes a subgraph in Mermaid, and `mmdc` fails with a parse error naming the token. The id is perfectly legal in the studio, and nothing in the export warns about it.

Labels escape `&` and `"` and nothing else. A label with a `<` in it reaches Mermaid as markup. An edge labelled `if a<b & c` rendered as `if a`, and a node labelled `<b>x</b>` rendered as bold text. An exporter that claims paste-ready output should escape the angle brackets or use Mermaid's numeric entity form (`#60;` rendered a literal `<` when I tried it).

All three are cheap fixes at the export boundary: prefix a reserved-word guard, de-duplicate after mangling, escape one more character class. They matter more than their size, because the exporter is the only thing standing between a studio user and a document another tool can read.

### What happens when the grammars are mixed

The envelope is shared, and the compilers are strict about their own grammar and tolerant of the other. Feed the flow seed to the Svelte generator and it returns five unnested `div`s in a column, with each incoming edge preserved as an HTML comment (`<!-- flow: check → serve (yes) -->`) and nothing else. Feed the layout seed to the Mermaid exporter and you get seven free-floating nodes, the card and its five children and the stray box, with a warning that they will float. Containership has no spelling in the exported text. Mermaid does have subgraphs, and the exporter could map a container to one, but the flow mode has no groups to export, so there is no case in the studio today that needs it.

The comments carry the one bridge between the grammars. A layout document that holds connections would keep them as annotations in the generated markup, a courtesy for the next human or model that reads the file. Everything else about a wire is gone by the time the tree compiles.

## Who owns the router

A graph document needs someone to put the wires on the plane, and the three projects answer in three ways.

studio-canvas hands the job to a vendored copy of the Eraser Labs layout package, MIT-licensed and, by the README's account, "kept in sync manually, not edited here." It is the larger part of the repository by far: the layout package's source runs to 27,381 lines of TypeScript outside tests, and 22,537 of those sit under `routing/`. The studio's own code is a Svelte app of about 1,150 lines for the store and 476 for the generator. The contract is in the checkpoint: build a `LayoutManager` from the entities, call `routeCorridorConnectionBatch` with repair and labels on, add straight connections afterwards. The studio is the thin client of a very thick router.

machines-ui answers the same question with a router of its own, `core/route.ts`, 237 lines. Its header states what it guarantees: every end steps out of its node by a short stub, the two stub ends are joined by the simplest orthogonal shape that "never doubles back on itself and never cuts through the two nodes it connects," and ties break by a fixed candidate order so that "the same input always gives the same route." The package ships a check for those promises, `scripts/route-check.ts`, which routes 16 side pairs from 42 relative positions and reports "480 cases… OK: every route valid." I ran it and got the same line.

Router validity is exactly the sort of property a grid of 42 positions cannot exhaust, so I swept it. Using the package's own 400 x 120 boxes, with each of the 16 port pairings and the target offset from the source in 10 px steps across the plane (dx from -800 to 800, dy from -500 to 500, overlapping placements skipped), I counted routes that run through the interior of either node.

| Sample | Cases | Routes crossing a node |
|---|---|---|
| The package's own grid | 480 | 0 |
| 10 px sweep, all 16 pairings | 231,104 | 2,500 (1.08%) |
| Random placements, 20,000 pairs | 20,000 | 164 (0.82%) |

The default pairing, from the bottom of one node to the top of the next, crosses only when the two boxes touch (all 39 failing placements have dy equal to the node height, so the gap between them is zero). The side-to-top pairings fail over a wider set: for a right port into a top port, a target whose top edge lies 0 to 30 px below the source's bottom, and a target within 30 px of the source's right edge. In the first case, the route leaves the source's right port, steps out 40 px, and comes back along the port's own horizontal line, straight through the source. A designer who stacks nodes tightly and routes from a side port will meet it. The check script's y offsets of 40 and 170 straddle the band between 120 and 150 where those cases fail, so a grid of 42 positions steps over it.

I would not read this as a defect in the design. A 237-line router that is right for the standard pairings at normal spacing, deterministic, and 0.3% diagonal (those 63 straight shortcuts in the random run are the documented tolerance, joining ends within 28 px with one line), is a good trade against a corridor router two orders of magnitude larger. The finding is narrower. The check script and the header make a universal claim, and the evidence is a sample. The cheap upgrade is to add the sweep to the script so that the claim and the check have the same reach.

## A flow with an engine is a third thing

The studio's flow document means "nodes, sequence, labels" and ends at a Mermaid file. machines-ui's means more. Its edges name a source port as well as a target (`source`, `port`, `target`), its nodes carry rules and a typed kind, and the package ships an engine that walks the graph and runs it. The spec in `specs/run-export-mcp.md` is blunt about where it started: the original run was "a simulation," the branch was `Math.random() < 0.6`, and the exported JSON was "lossy: it drops ports, side, look (`view`), edge colour and dash." The spec marks the format work as built, and the 198 format checks pass in my run; there is an engine with its own checks and a spec table of what verifies what. I ran the two engine scripts against a copy of the built engine: 198 format checks pass and 144 run checks pass, zero failures in both.

A graph that executes has gained a meaning that no export captures. Mermaid cannot say which output port a branch took, what a step reads from the step before, or what happens at a timeout. The studio can afford to discard geometry on export because routing is the renderer's job. A workflow builder cannot discard ports, because ports are the program. So the lesson of the flow grammar changes in machines-ui. Geometry stays out of the interchange format, sequence stays in, and the format grows whatever the engine needs.

The two flow tools therefore sit on a line. studio-canvas asks what a reader needs to see, and answers with a picture and a Mermaid file. machines-ui asks what a runner needs to execute, and answers with a schema. The tree grammar has a similar line, and unadi sits at the far end of it.

## The tree with a schema

unadi's node is `BuilderNode`, a Zod schema with `type`, `props`, `layout`, `styleRefs`, `styles`, `bindings`, `interactions`, `visibility`, and two ways to hold children: `children`, an array, and `slots`, a record of arrays. It has no coordinates. I searched the schema for positions and found none. Search the core package's index for the words edge, connector or flowchart and there are none either. unadi is a tree grammar all the way down, and its layout is authored. A designer sets display, direction and gap in an inspector, and the values live in the node's `layout` and `styles`. The 4,152-line `BuilderInspector.svelte` is where that authoring happens, and the node never needs to infer anything from where a box sits.

Set unadi next to studio-canvas and the two layout tools show the choice that sits inside "tree." studio-canvas infers its spacing from drawn geometry and gets a tool that feels like drawing, along with the stability and fidelity questions measured above. unadi states its spacing and gets exact output, along with an inspector four thousand lines long. Neither is mistaken. They serve different people, one who wants to sketch and one who wants to specify, and the two meet at the tree, which is why the tree is the right interchange point for them. A wireframe compiled by studio-canvas into Svelte markup could become a `BuilderNode` structure with every spacing value explicit, once the inference has done its work.

## What the split costs

Two documents mean two of everything that is per-document. The checkpoint lists them: per-mode history and undo, per-mode reset, JSON and Apply, selection and gesture state cleared on every mode switch. There are two export panels, Svelte in one mode and Mermaid in the other. A shape on the layout canvas has no relationship to a shape on the flow canvas, so a designer who wants the signup screen and its signup flow keeps them in separate files joined by naming discipline. The remaining-work list in the same checkpoint already names this ("fold the mode system into the flagship MDP Studio plan: one project file, schema-driven inspector, both grammars as views"), and item 7 on that list, promoting the scripted checks into Playwright, is the open one for confidence. The package has no tests of its own. The roughly thirty scripted assertions the checkpoint mentions ran in a preview session, and the only specs in the repository belong to the vendored router.

The split also means that the quality of each grammar's export is where the product is judged. I found three bugs at the Mermaid boundary and one in the Svelte generator, and none of them is deep. They live where an internal model meets an outside format, which is the place that a two-grammar design makes most important.

[Amrit: `packages/layout` and `packages/utils` are vendored from `eraserlabs/eraser-diagrams` under MIT. I did not check the upstream licence text or whether the copies have diverged. If studio-canvas ships anywhere, the licence file should travel with them. Also, the README's phrase "the production corridor pipeline" reads as Eraser's product; I could not tell from the files whether the router is public upstream or came from a private copy.]

[Amrit: should the gap fix and the three Mermaid guards go into studio-canvas? I made them only in scratch copies, and the repository is unchanged.]

## What to take from it

Keep boxes inside boxes in one document and boxes pointing at boxes in another, and give each document the machine that fits it: a serializer for the tree, a router for the graph. The split earns its keep when each export is faithful to its own relation, and the evidence here says the idea is sound and the exporters are young. Measure the spots where the model meets the outside world. A card with a row of two buttons loses its vertical rhythm, a node called `end` loses the diagram, and a router that is verified on 480 placements crosses a node on one placement in a hundred when swept at ten-pixel steps. Fix those, add the sweep and the render comparison to the test scripts, and the two-grammar tool has the invariants its README already claims. What it still cannot do is tell a flowchart from the wireframe it belongs to, and a third document, the one that says which screen each box in the flow stands for, is where the roadmap points.
