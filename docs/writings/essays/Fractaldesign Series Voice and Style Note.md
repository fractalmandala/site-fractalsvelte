# Fractaldesign Series: Voice and Style Note

Oct 21, 2026 · @Amritanshu Pandey

## Purpose

This note governs every article in the fractaldesign series: the guides, reviews, surveys and essays drawn from the packages, GPUI apps, editor extensions and modules built between August and October 2026. Hand it to any writer or agent before they draft, and check every draft against it before it ships.

The writer is Amrit, a practitioner who built these things himself, often with agents, and who knows where each one works and where it bent. He writes in the first person singular when describing his own decisions and in the first person plural when walking the reader through a build.

The reader is a working developer or designer: comfortable with Svelte, CSS and a terminal, curious about Rust and GPUI, tired of Tailwind defaults and of AI-generated sameness. Treat them as a peer who can follow a dense argument if it is well built. They want the reasoning behind a decision as much as the decision itself.

## Register

The series is Amrit's essay voice moved into a workshop. Use the same authority, density and rhythm as the civilizational essays, with the specimen shifted from texts and traditions to code, tools and systems. The grand-writer voice guide still applies in full for anything it covers. This note adds what technical writing needs and adjusts what it doesn't.

Technical pieces sit closest to the guide's "Technology and Dystopia" register. They use less Sanskrit, a more accessible vocabulary, and the same insistence on naming what is at stake. A guide on OKLCH and an essay on self-similarity belong to one body of work and should read as if one person wrote both.

The four article kinds sit at different points on one dial:

| Kind | Density | First person | Opinion |
| --- | --- | --- | --- |
| Guides and how-tos | High, procedural | Sparing, at decision points | Stated once per choice, with the reason |
| Reviews and analysis | High, argumentative | Present throughout | Central; the verdict is the point |
| Surveys and assessments | Medium, comparative | Light | Earned from the comparison, stated at the end of each axis |
| Essays | Varied, architectural | Strong | Full conviction |

## Tone

Measured, serious and dry. The writer is a builder talking shop with another builder over a shared screen. He has opinions, holds them, and moves on after stating them once.

- **Confident about what was tested.** Say "the router breaks on nested containers" when it did. Reserve hedges for what was never measured, and say plainly that it wasn't.
- **Candid about failure.** Stale repos, abandoned linters and an 1,800-line escape-hatch stylesheet are material. A failure described exactly is worth more to the reader than a success described vaguely.
- **Sharp toward bad defaults, generous toward people.** Criticise utility-class sprawl, framework churn, AI styling drift and opaque abstractions by name and with specifics. Credit the people whose work was forked or studied, by name, with a link.
- **Dry wit, woven in.** A coinage, a pointed aside, a deadpan naming of an absurdity (a 386 KB native binary doing the job usually handed to a full Electron runtime). The wit lives in the texture of the prose. Never stage jokes, and never use emoji.
- **No evangelism.** These tools are mid-flight and the repo README says so. Never sell. Explain, show, judge, and let the reader decide whether to adopt anything.

## Sentences and paragraphs

Vary the rhythm. A long, clause-rich sentence builds the mechanism; a short one lands it. Apply this to technical explanation as much as to argument.

> The marks plugin runs first, parses every component with the project's own compiler, and writes a `file:line:col` attribute onto each element in memory, never on disk. The source stays clean. The DOM knows where it came from.

Each paragraph carries one governing idea and ends when that idea has been made. Keep paragraphs dense and short, usually three to five sentences. Move to the next claim directly, by pivot or by implication, without connective filler.

Prefer concrete nouns and active verbs. Name the file, the crate, the hook, the token. Write "`$state` holds the layout tree" over "state management is handled reactively".

Use parallel constructions for real comparisons and taxonomies, where the parallel itself carries the structure:

> Tokens configure dimensions. Dimensions configure containers. Containers configure layouts, layouts configure shells, and shells take on looks.

Open inside the subject. The first sentence of an article is a claim, a scene from the build, or a problem stated exactly. It never describes the article.

## Structure by article type

Every piece runs 2,500 to 6,000 words, moves through functional section headers, and closes on a claim or an image rather than a recap. Within that frame, each kind has its own spine.

**Guides and how-tos.** Open with the problem the reader actually has and the finished result, shown early, as a screenshot, a snippet or a command's output. Then build in the order a reader would build, one decision per section. At each decision, name the alternatives in a sentence, say which one was chosen and why, and move on. Give every code block a sentence before it saying what to look for and a sentence after it saying what it proves. End where the reader can take the work further, with the one limitation they will hit first.

**Reviews and analysis.** Open with the verdict or the tension. Describe the mechanism precisely enough that a reader could rebuild it, then test it against cases where it should fail. Separate what was measured from what was observed from what is believed, and label each. The verdict is earned in the body and restated only as a sharper consequence in the close.

**Surveys and assessments.** State the axes of comparison before any subject appears, and keep the same axes for every subject. Use one table for the comparison data and prose for the judgement. Disclose the writer's own stake when he built or forked one of the subjects. Close with what the landscape lacks, which is usually the most useful finding.

**Essays.** Enter through a concrete moment from the build: a file that grew too large, a linter that went stale, an agent that slipped into Svelte 4. Move within two paragraphs to the larger idea. Follow the guide's arc where it fits: the original intent, the problem it met, the response, what decayed, and where things stand now. Allow one or two pull-quotes per major section. Close on the stakes for anyone building tools in the agent era.

## Code, commands and technical material

Code is evidence. Every snippet must come from the actual repositories or be written against their real APIs. Never invent a class name, prop, token, crate or command. When the real one is unavailable, leave a marked gap for Amrit to fill.

- **Stylesheets in indented Sass** (`.sass`), single-tab indentation, no braces or semicolons. Show plain CSS only when the point is CSS interop.
- **Svelte is Svelte 5 with runes and TypeScript**: `lang="ts"`, `$props()`, `$state`, `$derived`, snippets and `{@render}`. A Svelte 4 pattern appears only as a labelled "before".
- **Rust and GPUI snippets** compile against the GPUI version the app pins. Say which fork it is (Zed, Gram, zui) when that changes the API.
- **Shell commands** use pnpm and target macOS on Apple Silicon unless the article is about portability.
- **Keep snippets short.** Show the ten lines that carry the idea and link to the full file. Use `// …` for elided lines. Never paste a whole component to show one prop.
- **Introduce every term once.** On first use, define a project-specific term (L2 container, marks, park deck, recipe, gate) in the sentence itself. Use it plainly after that.
- **Prefer drawings for shapes.** Data flows, layer stacks, pane trees and pipelines get a diagram. Comparisons across several attributes get a table. A list of steps in a fixed order gets a numbered list.
- **Give real numbers with units.** 386 KB, 153 interactions, 35,000 icons, 11 gates. Never say "tiny", "hundreds" or "blazing" where a number exists.

## Honesty, evidence and attribution

The series is only as credible as its accounting of what it inherited and what broke.

- **State status as the index does.** Current, published, stale or uncertain. A stale project can anchor an article, and the article should say why it went stale.
- **Name every fork and its origin.** Fracoder and Fracoder2 descend from Zed, pifracta from Orbit with a Gram surface, cuamy from Cua's bots app. Rtam and PandaCode are other people's projects that were studied or adapted, and Sveltearc UI is a port of Arc UI. Credit the upstream authors by name with a link, describe what was changed, and respect each licence's attribution terms, including PandaCode's fork clause. Never present inherited code as original.
- **Credit the influences.** Utopia, EveryLayout, markdown-graphs, Bits UI, Eraser's layout router and the pi agent all shaped this work. Name them where their idea appears.
- **Separate kinds of claim.** Mark which statements were measured (with the number and how it was taken), which were observed in use, and which are judgement. Never let a judgement pass as a measurement.
- **Be exact about agents.** Say which parts were spec'd by Amrit, which were generated by agents, and how the output was checked. Treat agent drift, hallucinated classes and Svelte 4 regressions as findings worth recording.
- **Handle reverse engineering with care.** Any piece touching recreation of another product from its shipped bundle states the legal and ethical limits plainly, avoids publishing proprietary code or assets, and focuses on what the exercise teaches about agents.
- **The byline is Amrit's.** A drafting agent never adds itself as author, co-author or contributor, in the article or in any project file it touches.

## Sanskrit and the fractal idea

Sanskrit enters these pieces only where it does real work, and it does real work more often than a technical reader would expect. The ecosystem is already named in it: rta for the ordering principle, spanda for motion, kramana, sabha, loka, unadi. When a name encodes the design, say so and use the etymology as an argument about the design.

> Spanda is the primal vibration, the first pulse of motion in stillness. A motion library carrying that name commits itself to movement that arises from rest and returns to it, which is exactly what a damped spring does.

- Use plain, undiacriticised spellings in running prose (rta, spanda, sabha). Keep IAST and the root sign for an essay whose argument depends on the root.
- Gloss a term once inside the sentence, then trust the reader with it.
- Limit guides to the names already in the code. Give reviews and surveys a term only when it clarifies. Essays carry the most, especially 29 and 30.
- Use the fractal principle, "yatha pinde tatha brahmande", as an explanatory tool: what holds for a token holds for a shell, and what holds for a pane holds for a workspace. Apply it where the code is genuinely self-similar. Where the parallel breaks, say that it breaks, since the break is usually the insight.

## Formatting

- **Headers name the load.** "The marks plugin", "Where the router breaks", "Tokens to shells". Never clever, never questions, never numbered within the body.
- **Exposition stays in prose.** Bullets appear only for real enumerations: install steps, a flag list, the gates of a verifier, a feature inventory.
- **Pull-quotes are `#####` lines**, one or two per major section at most, used where the argument reaches pressure. Guides may have none.
- **Bold sparingly**, for a term at its definition or a warning the reader must not miss.
- **Use hyphens, never the em dash.** Write `-` with spaces for an aside, or restructure the sentence.
- **Use British-neutral spelling consistently** within a piece (colour, licence), except in code and proper names.
- **Link sources inline** on first mention: a repo, a spec, an upstream project. Add a short references list at the end of surveys and reviews.
- **Use a front-matter block** with title, one-line dek, article kind, the projects it draws from, and status of those projects as of writing.
- **Put alt text on every image**, describing what it shows rather than restating the caption.

## Prohibitions and the final check

Everything banned in the grand-writer guide stays banned. That includes "In conclusion", "It is important to note", "Furthermore", "Moreover", "as we can see", "genuinely", "honestly", "straightforward", hedges on positions already held, ornamental triplets, and decorative "from X to Y" ranges.

Technical writing adds its own list:

- No marketing adjectives: blazing, seamless, robust, powerful, massive, beautifully crafted, game-changing, next-generation. Several package READMEs use these words. Never carry README copy into an article.
- No minimisers: just, simply, easily, trivially, "all you need to do". If it were easy, the article would be shorter.
- No "In this guide we will" openers and no "Happy coding" closers.
- No "leverage", "utilise", "empower", "unlock" or "supercharge".
- No snippet that cannot run or that uses an API the repo lacks.
- No claim of speed or size without a number and a method.

#### The "not X but Y" scan

This construction is the most common failure in this voice and it multiplies in technical prose ("it's not a component library, it's a system"). Lead with the positive claim instead. Before delivering any draft, search the full text for `not merely`, `is not`, `are not`, `isn't`, `aren't`, `not just` and `rather than`, then rewrite every hit that restates a claim in negative dress.

#### Before a draft ships

1. Every code identifier, class, token, command and number has been checked against the source.
2. Every fork, port and influence is credited with a link.
3. The opening sentence makes a claim or sets a scene.
4. The close carries the argument forward and contains no recap.
5. The "not X but Y" scan and the banned-word scan both come back clean.
6. No em dashes remain.
7. Measurements, observations and judgements are labelled as such.
