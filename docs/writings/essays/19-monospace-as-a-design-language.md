---
title: "Monospace as a design language: ASCII charts, terminal motion and character-drawn UI"
dek: "A character grid gives a chart its density, its plain-text honesty and a place in documentation. It also hands the designer a font's glyph coverage, a width model that only works for narrow characters, and a per-cell rendering bill. Measured on machines-ui: 92 drawing glyphs, one font, 200 frames of fire at three sizes, and a sparkline that cannot draw zero."
kind: Review
projects: machines-ui (primary); monocode and fractalgraphy checked, see the notes
status: machines-ui - 267 Svelte files, about 38,000 lines in src/lib, MIT; glyph census, font coverage, quantisation maths, width tests and a rendering benchmark run in a sandbox; the package's own build, tests and docs site not run. fractalgraphy - no source found (see below). monocode - not a monospace project.
date: 2026-10-21
---

# Monospace as a design language: ASCII charts, terminal motion and character-drawn UI

A chart drawn in characters makes a claim before it shows any data. It says that the page is made of text, that the reader's font is the rendering engine, and that a graph belongs wherever a paragraph can go. A README, a terminal, a commit message and a docs page can all carry it. The claim is attractive and has a price, and the price falls on the three things a designer normally takes for granted: the glyphs exist, the glyphs line up, and the number of glyphs on screen is cheap.

machines-ui is the monorepo's long argument for the claim. Its README sums it up: "Svelte 5 components drawn with characters: graphs, animated terminals, diagrams, and a node-and-edge workflow builder. Dashed frames, block glyphs, monospace type." This essay audits what that buys and where it stops, with measurements from the package's own source. The glyph-set header credits the lineage: the sets were ported from a project called markdown-graphs, and its first line of principle is that glyphs draw the chart, with no SVG and no canvas.

## What the package contains

The source tree under `src/lib` holds 267 Svelte files and about 38,000 lines of Svelte and TypeScript. The families are these.

| Family | Svelte files | Examples |
|---|---|---|
| graphs | 32 | Bars, Spark, Heatmap, Gantt, Funnel, Waterfall, Waffle, Table, Tree, Uptime |
| animated | 31 | Terminal, Rain, Fire, Life, Mandel, Typewriter, Boot, Ticker, plus a set named for Indian ritual and nature (Agni, Aum, Damru, Diya, Ganga, Japa, Mandala, Surya) |
| frame | 8 | the dashed frame every graph sits in, corner and arrow parts, the motion helpers |
| diagram | 6 | ASCII diagrams with computed widths, and a parser |
| flow | 50 | the workflow builder |
| ui | 79 | inputs, fields, tabs, a shadcn-flavoured set |

Two details on how the "characters" are really used. The dashed frame is built from CSS: four `repeating-linear-gradient` backgrounds, one per edge, with a caption and corner glyphs set on top as text. The dashes are paint and the rest is type. And the charts themselves are real text, one `<span>` per cell for the small ones, with glyph sets named `shade`, `ascii`, `hash` and `bar` selectable per component. The glyphs sit in the DOM as text, though 30 of the graph and animated files set `user-select: none` on their art, the sparkline among them, so copying a chart out of the page is a thing the author has to allow.

## Density, and what the cell costs

The density case is strong. A sparkline spends one cell per data point: twelve points are twelve characters, about the width of a word. An 80-column line holds an 80-point trend. Nothing in a vector chart gets that close to the information, since the axes, ticks and padding of an SVG chart cost more space than the data they annotate.

The heat map, activity, waffle and cells charts all draw from the same intensity glyph set, one glyph per value, and neighbouring values line up because the font makes them line up. Text layout does the arithmetic that a chart library would otherwise do.

The cost arrives when the grid gets large or moves. The animated components redraw at fixed steps (the fire runs at 90 ms per step by default, 60 columns by 14 rows). The component's author left a comment on how, above the function that draws a row of heat: "Run-length encode one row of heat into classed segments, never per-cell spans." I rebuilt that technique in a test page and measured it against the naive version, with the package's own font loaded in headless Chromium, rebuilding the whole grid each frame and forcing layout. The page is a replica of the technique and not the component itself, and the sandbox renders in software, so read the numbers as ratios.

| Grid | Per-cell spans (elements, median ms) | Run-length segments (elements, median ms) | One text node (median ms) |
|---|---|---|---|
| 60 x 14 (840 cells) | 854 elements, 5.5 ms | 210 elements, 1.1 ms | 0.2 ms |
| 120 x 30 (3,600 cells) | 3,630 elements, 24.1 ms | 672 elements, 3.4 ms | 0.5 ms |
| 240 x 60 (14,400 cells) | 14,460 elements, 99.1 ms | 1,905 elements, 10.9 ms | 1.9 ms |

At the default size even the naive version fits in the 90 ms step. At 240 by 60 it takes 99 ms to lay out one frame, longer than the step it serves, while the run-length version takes 11 ms. The ratio holds at about five to ten times across sizes and is the reason the comment exists. The single text node is cheapest, and it carries no per-cell colour, so it suits monochrome rain and fails for a flame whose core is a different hue from its edge.

The honest reading is that a character grid scales with the number of colour changes and not the number of cells. A design that keeps colour regions coarse, which the fire does by quantising heat into four tones, stays cheap at sizes where a cell-per-element version stalls.

The animation code takes two other measures that suit a grid. The fire uses a seeded generator (a mulberry32 function, "so a seed replays the same burn"), which makes frames reproducible and suits the package's screenshot baselines. And motion respects the reduced-motion preference: `prefersReducedMotion` is called at six sites in the shared motion module, and 48 component files mention reduced motion.

## Honesty: what eight levels can say

A glyph chart is honest in one way a vector chart cannot be, since it shows its own resolution. A sparkline of eight block characters has eight heights, and a reader can see it. That honesty has limits, and the arithmetic is worth doing, because `GraphSpark` maps a value to a glyph with `Math.round((value / max) * (set.length - 1))` and then draws the glyph, whose height differs from the value.

I computed the drawn height against the true height over a thousand values for each preset. The block glyphs from ▁ to █ have heights of one eighth to eight eighths.

| Glyph set | Mean error | Worst overstate | Worst understate | Zero drawn at |
|---|---|---|---|---|
| default (▁▂▃▄▅▆▇█) | 6.7% of max | 17.8% | 5.3% | 12.5% height |
| preset `bar` (▁▂▃▅█) | 9.4% of max | 12.5% | 24.9% | 12.5% height |

The default set is biased upward at the low end. The index runs from 0 to 7 but the glyph heights run from one eighth to eight eighths, so a value of 8% of the maximum rounds to the second glyph and is drawn at 25%. The `bar` preset skips ▄, ▆ and ▇, so its five levels are unevenly spaced, and a value at 75% of the maximum is drawn as ▅, which is 62.5% tall. In both, the smallest glyph is a visible bar. A sparkline built from block characters cannot draw zero, and a series that dips to zero will show a one-eighth stub where nothing happened.

A smaller quirk shows how the code handles scale. `GraphSpark` takes `Math.max(...data, 1)` as the maximum. The floor of 1 keeps an all-zero series from dividing by zero, and it also means a series whose values all lie below 1 is drawn against a maximum of 1. The data `[0.1, 0.2, 0.3, 0.4]` renders as ▂▂▃▄ where scaling to its own maximum would give ▃▅▆█. Percentages stored as fractions, which is a common shape for them, draw flat.

None of this makes the chart wrong. A sparkline shows a shape, and a reader asked for a number should be given the number. The `Kpi` component pairs a figure with a small trend, which is the right division of labour. The error figures matter to the author who picks the `bar` preset because it looks balanced, or who uses the sparkline for a metric whose zero is meaningful.

## The font is the renderer

The most consequential fact about a character-drawn UI is that the browser does the drawing with whatever font it resolves, glyph by glyph. A missing glyph moves to a fallback font, which may have a different width, a different weight and a different idea of what a triangle looks like.

I counted every non-ASCII character in the source of the frame, graph, animated and diagram components. There are 103 distinct characters, 92 of them used for drawing once prose punctuation (dashes, quotation marks, the times sign) is set aside, with 1,233 uses in total. The most used is the box-drawing horizontal ─, with 638 uses in 16 files. Then come the vertical box line, the block ramp █ ▒ ░ ▓ and ▁ to ▇, arrows, and triangles.

Then I read the shipped font, Google Sans Code (a 59 KB woff2 with weight and monospace axes), and the glyph tables of three monospace fonts that a visitor's machine might fall back to.

| Font | Drawing glyphs covered (of 92) | Uses that fall back (of 1,233) |
|---|---|---|
| Google Sans Code, as shipped | 72 | 88 (7.1%) |
| Liberation Mono | 44 | 205 (16.6%) |
| DejaVu Sans Mono | 92 | 0 |
| FreeMono | 92 | 0 |

The shipped font covers the whole block ramp and the box-drawing set the package relies on, and every glyph it does cover has the same advance width as the letter M, 0.6 em. The 20 glyphs it lacks are the triangles (▶ ◀ ▷ ◁ ▸ ◂ ▾), the check and cross (✓ ✗), the progress marks (▱ ▰ ❚), the diagonal and double arrows (↗ ↖ ↘ ↙ ↔ ↕ ➜) and the diamond ◇. The triangles carry the play controls of the flow player and the workflow animation, so the buttons labelled "Previous step" and "Next step" show a fallback glyph on every machine.

Where that fallback comes from decides whether the grid survives. DejaVu Sans Mono carries all 20 at 0.602 em, two thousandths wider than the 0.600 em cell, so a 64-character row drifts by about two pixels at 16 px. FreeMono carries them at exactly 0.600 em. Liberation Mono carries two of the twenty. And if the platform's fallback is a proportional font such as DejaVu Sans, the same glyphs span 0.50 to 0.84 em, which pulls a column of progress marks out of line. I did not test the macOS fallback chain, where Menlo or SF Mono and the system symbol fonts apply, so the Mac result is open.

The remedy is cheap. Add the 20 glyphs to the shipped font file, or draw the controls from CSS shapes, or replace the eight triangle variants with the two that the controls need. A glyph census as a build step would catch the next addition: a script that reads the characters used in source and checks them against the shipped font's cmap. The package already runs a large `prepack` chain of such lints for classes, palette and icons, so the machinery has a place to sit.

## The width model

Character-drawn diagrams promise alignment, and the ASCII helpers compute it rather than leave it to hand counting. The header says so: "every line lands on the same width: borders line up because they are computed, not hand-counted." The computing uses `String.length`, which counts UTF-16 code units, not display columns.

For Latin text the two agree. For wide and combining characters they diverge. I ran the real helper module on labels in a 24-column row and measured the result with a display-width library.

| Label | Row width (units) | Row width (columns) | `padEnd(label, 12)` (columns) |
|---|---|---|---|
| ASCII "api gateway" | 24 | 24 | 12 |
| precomposed accents "café déjà" | 24 | 24 | 12 |
| arrow "a → b" | 24 | 24 | 12 |
| emoji "🚀 deploy" | 24 | 24 | 12 |
| "café déjà" written with combining accents | 24 | 21 | 9 |
| CJK "日本語のサービス" | 24 | 32 | 20 |

A diagram whose labels are in Japanese gains one column per character, eight in that label, on every row that holds one, so its right border shears away from the rest. Combining accents (the form that decomposed text arrives in from some sources) pull it three columns short. The emoji case lines up for an accidental reason: the helper places each UTF-16 unit in its own cell, an emoji is two units, and it occupies two columns. The model works as long as every character is either one unit and one column or two units and two columns.

The fix is a column-width function in place of `.length`, a few dozen lines or a small dependency, applied in `padStart`, `padEnd`, `splitLabeledEdge` and `overlayRow`. The question it raises is more interesting than the patch. A monospace design language assumes that text is a sequence of equal cells, and the world's scripts disagree. If the package's audience is English-language developer tooling, `.length` is a defensible simplification and a documented limit. For anything localised, the grid itself needs a position on wide characters, and the position has to be written down.

## What a screen reader gets

A chart made of characters has a second, hidden reader: the one whose software reads every glyph aloud. A sparkline of eight blocks read literally says "lower one eighth block, lower three eighths block", forty times over. The package's answer is to hide the glyphs and add a spoken summary. In `GraphSpark` the glyph row is `aria-hidden` and a visually hidden span carries the description.

I scanned all 63 graph and animated components for a screen-reader channel (a visually hidden span, an `aria-label`, a role, or a real table). Twenty-seven of the 32 graph components have one, and 11 of the 31 animated ones do, five of those only as labels on play and reset buttons. The animated components without one are largely decorative simulations such as fire, rain and typing effects, and several mark their art as hidden. The summaries vary in how much they say. The bar chart's text names the two series and the step between them. The countdown speaks its remaining time. The waffle speaks its percentage. But `GraphSpark` speaks "Sparkline with 12 points", `GraphTree` speaks "Tree with N nodes", and the heat map speaks its row and column counts, with a spoken label per row. For those, a listener learns that a chart exists and that it has a size, and learns nothing of the data.

That gap is typical of the medium and it is solvable, because the source values are in hand. The sparkline could say its first, last, minimum and maximum values, as a one-sentence summary, at no cost to the visual design. The package's `GraphTable` and `GraphInvoice` use real `<table>` elements, which suggests the right pattern for the dense ones: a character-drawn view over a semantic one.

Static scanning has limits. I read the components and did not run them against a screen reader, and a few of the 25 components without a hit may expose their numbers as plain visible text that a listener does reach.

## Docs-adjacency

The strongest argument for the medium is where it can live. The sparkline above survives being pasted into a README, a pull request description or a terminal, where an SVG does not, and the graphs came from a Markdown graphing project before they were Svelte components. The package keeps that heritage by design: a docs site with a live example per component, a script that extracts props and defaults into pages, a screenshot suite with baseline, current and diff folders, and a seeded animation so the screenshots are stable.

The medium also makes documentation and interface the same material. A diagram in the docs and a diagram in the product are both text laid out in a grid, so one set of conventions covers both, and a reader who learns to read one reads the other. The flow builder, with its nodes and edges and an inspector, is the family that reaches for conventional UI: 50 Svelte files of panels, tabs and menus, where the character idiom becomes a skin over ordinary components.

## Where it breaks, and where to use it

The findings fall into two groups. Some limits belong to the medium: a block glyph has eight heights and draws zero as an eighth, a fallback font can change a cell's width, wide characters take two columns, and a screen reader needs a second channel. Others belong to this implementation and have small fixes: twenty glyphs missing from the shipped font, a width function that counts units, a scale floor that flattens fractional data, and summaries that omit the numbers.

Used well, the medium suits the places where a reader scans rather than measures: status, trend, shape, structure, progress, and the motion that says a process is alive. It suits developer-facing and documentation-adjacent products, where the audience reads a terminal anyway and wants a chart to survive a copy and paste. It suits a design system that wants one visual language from the docs to the dashboard.

It suits less well anything where the exact number is the point, anything localised into scripts with wide or combining characters, and anything whose motion runs at a size that turns every cell into a node. For those, the pattern in the package's own tables, a character view over a semantic table, is the way to keep both.

## What to take from it

A character grid buys density, plain-text portability and a shared look from the docs to the product, and it charges three bills: the glyphs have to exist in the font that ships, the width of every character has to be one or two cells, and the number of coloured regions has to stay small. machines-ui pays the first partly (72 of 92 drawing glyphs in its own font), the second by assuming Latin text, and the third by run-length encoding its animation, which keeps a 240 by 60 fire at 11 ms a frame against 99 ms for a cell per element. The chart's honesty has a floor of one eighth, and the sparkline's code should say so or fix it.

[Amrit: the brief names "fractalgraphy plans" and "monocode" as sources. I found no fractalgraphy project in the monorepo; the only trace is a zero-byte `fractalgraphic-design-system.md` in `fractaldev/frcked` and the name of a cache folder for a `fractalmandala/fractalgraphy` path that no longer exists on disk. Monocode is a code-to-design-to-code tool and uses a monospace font in five places; it has no character-drawn UI, so I left it out. If the fractalgraphy plans live somewhere I cannot see, point me at them and I will add a section.]

[Amrit: should I turn the four implementation findings (the 20 missing glyphs, the `.length` width model, the `Math.max(..., 1)` floor and the thin spoken summaries) into a short issue list for machines-ui? The glyph census and width tests are scripts I can hand over as they stand.]
