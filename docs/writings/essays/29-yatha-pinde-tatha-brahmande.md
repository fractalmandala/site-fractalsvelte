---
title: "Yathā piṇḍe tathā brahmāṇḍe: self-similarity as a software architecture principle"
dek: "The fractaldesign work leans on one idea, that what holds for the part holds for the whole. Tested against the code, it holds in three places: a split tree, a grid ladder and a set of axis classes. It stops where the parts differ in kind, and the author's own diagram tool says so in its first line."
kind: Essay
projects: fractalstyler, fracoder, modular (crates/fractal), svelte-surface, studio-canvas
status: fractalstyler is published (v1.4.0) and fracoder is published. Svelte-surface is current in the root AGENTS.md, and modular is listed there without a status. Studio-canvas has no entry in either project list, so its status is uncertain, and I read only its README. The root AGENTS.md also lists trellis-svelte as current, but I found no directory of that name, so it is not examined here. Counts were taken by script from registry.json and the Rust source. I did not build or run the Rust workspace.
date: 2026-10-21
---

# Yathā piṇḍe tathā brahmāṇḍe: self-similarity as a software architecture principle

The architecture document for the modular pane engine says a split has a left and a right. Its struct list gives `Split` an `axis`, a floating-point `ratio` between 0 and 1, and two children named `left` and `right`. The code in `crates/fractal/src/document.rs` says something else. There, a `Split` carries an `axis`, a vector of `weights` "summing to 1", and a vector of `children`, each of them a `Node`. The binary tree in the document grew into an n-ary tree in the source, and nobody went back to the prose.

I start with that drift because it is a small proof of the idea this essay tests. A tree that nests the same shape inside itself does not care how many children each level holds. The document drew two, the code allows any number, and the structure stayed one thing. That indifference to scale is what the series means when it uses the word fractal, and the fractaldesign repos lean on it harder than any other idea: tokens configure dimensions, dimensions configure containers, containers configure layouts, layouts configure shells, panes split into panes, and the camera moves between groups of them. I want to ask where this holds in the code, and where the word is doing the work that a measurement should do.

## The maxim and what I take from it

The Sanskrit maxim the project borrows reads yathā piṇḍe tathā brahmāṇḍe: as in the body, so in the cosmos. Piṇḍa is the body, the compact whole that a hand can hold. Brahmāṇḍa is the cosmos, brahma joined to aṇḍa, the egg, the whole that holds everything. The maxim states a correspondence between the two, and it reaches me in more than one wording, so I have not traced it to a single text and do not attribute it to one. I use it as the project does, as a statement of method: what is true of the small thing is a guide to the large one. [Amrit: if you have a text in mind for the wording the project uses, give me the source and I will cite it, since the argument that follows depends on the roots and not on where the line first appeared.]

The fractalstyler introduction goes further and names ṛta, the ordering that holds the cosmos and its parts in fitting relation, saying "the great design, ṛta, is fractal", and asks "can styling systems not be fractal too?" That is a design stance and I treat it as one. I cannot assess it as cosmology, and the essay does not need to. What I can do is hold the code to the standard the stance sets, because a claim of self-similarity makes predictions that a repository can fail.

I count three tests. The same operation must apply at every level. The rule that constrains one instance must constrain all of them. And the result of an operation on a part must be something that can be treated as a whole. The sections below run each part of the work through them.

## The split tree

The modular engine is the cleanest case, and it passes all three. The node type in `document.rs` is an enum of three variants, `Split`, `Panel` and `Stage`, and a `Split` holds a list of `Node` values, so a split can sit inside a split to any depth. The module's README lists the operations in `ops.rs` as split, close, pin, park, restore and float, and the architecture document describes the geometry pass as a recursive division, in which each split divides its rectangle among its children by axis and weight. I did not trace every call, so I take the recursion from the types and from that description. One rule, every depth. That is the first test, passed by construction.

The second test shows in the invariants. The architecture document states that a pane's header "must never wrap into multiple rows", and the vocabulary file spells out the anatomy: tabs on the left, the creation button after them, the drag area filling the rest, the pin and close controls at the trailing end, all in a single row one tab tall. Two named tests, `test_fractal_pane_header_controls_sit_in_one_row` and `test_fractal_deck_cards_sit_in_one_row`, hold it in place. A rule written once for a pane binds every pane, whether it is the only one on the stage or the ninth in a nested split. Pinning follows the same pattern, since a pinned panel keeps its rect and a weight change takes its share from unpinned siblings.

The third test is the camera. `Frame` in `document.rs` is an enum of `Overview`, `Stage` and `Nodes(Vec<PanelId>)`, and the last variant frames any set of panels. Zoom to a group and that group behaves as the whole window for the duration: it fills the view, it can be navigated into, and the history stores the frame so you can step back out. The README of Fracoder, the editor built on this engine, puts the consequence plainly: split anything, drag any tab anywhere, float or hide panels, and "move the camera between groups of panels instead of juggling docks". A part treated as a whole is the strongest form of the maxim, and it is a real feature with real types behind it.

Fracoder is a fork of Wu, which is a fork of Zed, and the pane vocabulary in the modular documents still points at the `workspace` crate those forks inherit. I did not diff against Wu or Zed. The tree and the camera live in a crate named `fractal`, which I take to be the new work, and the workspace around it descends from Zed Industries and from Wu's author, farshed.

## The grid ladder and the axis classes

Fractalstyler passes the same tests in a smaller place. The introduction's rule for responsive grids is a divisor chain: a grid of six cards steps down to three, then two, then one, "but never 5 or 4, for that breaks harmony", and a grid of four steps to two and never three. The rule holds at every width and for every card count, so it is the same operation applied at each breakpoint, which is the first test again. The result is easy to see on a page. Every column count in the chain divides the card count evenly, so no row ends short.

The axis classes pass the second test. In the skill file, `.el-variants`, `.el-shape`, `.el-size`, `.el-pad` and `.el-shadow` are qualifiers that "work on a button, an input, a select, a card or a div", and the card in the skill's own example is `<article class="card el-variants el-pad" data-variant="primary" data-pad="md">`. One vocabulary of variant, shape, size and padding, applied at whatever scale of element the author chooses. A button and a card do not share an implementation, and they share a grammar. That is what the maxim claims at its smallest, and I count it as earned.

## Where the layers stop repeating

The layered claim is the one I would test hardest, because it is the one that gives the project its name. The introduction states the heuristic as a chain: everything is a fractal, fractals group in layers, one layer seeds the next, from tokens to appshells. For the claim to be self-similarity and not a taxonomy, the layers would have to resemble one another, with a similar number of members, a similar mode of composition and a similar relation to the layer below.

The registry says they do not. Of its 481 entries, the layer counts are:

| Layer | Entries |
| --- | --- |
| L0 | 2 |
| L1 | 156 |
| L2 | 49 |
| L3 | 31 |
| L4 | 17 |
| L5 | 141 |
| L6 | 64 |
| Custom | 21 |

I took these from the `layer` field of `registry.json` in fractalstyler 1.4.0, so the counts are measured. They are not a fractal profile. They look like a system with two heavy layers, dimensions at 156 and looks at 141, and a thin middle of containers, layouts and shells with 97 between them. L0, the tokens, contributes two classes, because tokens live as custom properties and not as classes, which means the layer that is meant to seed the rest is mostly absent from the registry that describes it. The introduction describes five levels, L0 to L5, while the registry and the MCP server's layer filter carry L6 and a Custom bucket, so the story and the data have already parted.

Judgement, and I hold it loosely: the layers are an ordering of dependency, and the word fractal overstates what the ordering is. Dimensions are built from tokens, containers are filled by dimensions, layouts arrange containers. That is a real and useful hierarchy. It is a ladder, in which each rung takes a different job, and it differs from a pattern that repeats at each rung. The introduction's line that at Level 4 "our fractal structure mirrors itself", with dimensions filling containers from within and shells wrapping them from outside, describes a symmetry of direction, and I find it a fair image but cannot check it against a test.

##### A ladder is useful, and calling it a fractal is a promise the registry does not keep.

## Where the parallel breaks

The style note for this series says that where a parallel breaks, the break is usually the insight. Three breaks in this body of work are worth naming, and one of them the author wrote down himself.

The first is inside modular. Only one of the four regions recurses. `Stage` holds the tree of splits. `Side`, `Floating` and `Hidden` are flat lists, a docked set, a set of free-floating panes and a deck of parked cards. The stage is also singular: the code comment says there is "at most one, and it never collapses". A fractal has no privileged scale, and this layout has one, by design, because an editor needs a place where files open. Likewise a `PanelNode` is a tab group, a vector of view ids with a selected index, and it is a leaf. A view inside it is not a layout, at least in the types I read. A pane cannot hold a workspace the way a workspace holds panes. The camera framing groups is real, and the nesting stops one level above the content.

The second is the documents. The architecture file draws a binary tree where the code has an n-ary one, and the vocabulary file instructs "Use 'pane'. Never 'panel' for this", while the Rust names `PanelNode` and `PanelId` stay. A system that claims one rule at every scale should find it easy to keep one word at every scale. These are small, measured drifts, and they are the ordinary ones.

The third is the clearest, because it is a design decision and not a drift. The README of studio-canvas opens with "Two grammars, one canvas", and its premise is that "wires and boxes have different grammars, so they are two different documents". A layout is a tree whose structure is containership, and it compiles to Svelte markup. A flow is a graph whose structure is sequence, routed by the corridor router from Eraser's `@eraserlabs/layout` package and exported as Mermaid with no geometry. The tool is built on the observation that one self-similar document cannot hold both, because a tree nests and a graph connects, and forcing them into one shape loses what each is for. I read that as the most honest sentence in the whole body of work on this subject, and it was written by the author of a project that otherwise leans on the other idea.

Svelte-surface supplies the other kind of structure, which is a loop. Its README draws the pipeline as `code ──marks──▶ DOM ──bridge──▶ host ──ref──▶ edit-engine ──bytes──▶ code ──HMR──▶ DOM`. A click in the canvas resolves through an in-memory `data-fs="file:line:col"` mark back to a byte range in the source, and the edit returns to the DOM through hot reload. That is a cycle at one scale and has no similarity across scales. It is a good design and it needs a different word.

## What the principle is good for

Put the passes and failures together and the maxim sorts into something a builder can use. Self-similarity is a property of operations and rules, and the test is whether one rule can be written once and applied at every level. It holds for the split, the divisor ladder and the axis classes, and each of those is a place where a single definition replaced a family of special cases. That economy is the benefit, and it is concrete: one geometry pass, one header rule, one set of qualifiers for every element.

It is a poor description of taxonomies, such as the layer ladder, and of structures that differ in kind, such as boxes and wires or a tab group and a split. There the pull of the metaphor does harm in a specific way, because it invites a designer to look for the repeating shape and to bend the parts until they fit. The studio-canvas README is a record of someone declining to do that.

A short working rule follows from the three tests. When the word fractal is used for a design, ask which operation is the same at every scale, and name it. If the answer is a function that recurses, a rule that every instance obeys, or a part that can be framed as a whole, the word has earned its place. If the answer is "the layers build on each other", the word is a metaphor, and the design is better served by saying ladder.

The maxim itself is not weakened by this. It says that body and cosmos correspond, and it has lasted as an idea because it is applied with discrimination, as a way of reading one by the other and not as a promise that they are the same thing at every scale. The code that honours it does the same. It finds the places where the correspondence is exact, builds there with confidence, and marks the places where it ends.

## References

- `modules/modular/ARCHITECTURE.md`, `docs/VOCABULARY.md` and `crates/fractal/src/document.rs`, `ops.rs`, `geometry.rs`, `navigation.rs`
- `apps/fracoder/README.md` (Fracoder is a fork of Wu by farshed, itself a fork of Zed by Zed Industries)
- `packages/fractalstyler/registry.json` (v1.4.0), `skills/fractalstyler/SKILL.md`, `reserve/docs/01-introduction.md`
- `apps/svelte-surface/README.md`
- `fractalmandala/folding/fractutils/vending/studio-canvas/README.md`; the corridor router is Eraser's `@eraserlabs/layout`
- Root `AGENTS.md` for project status
