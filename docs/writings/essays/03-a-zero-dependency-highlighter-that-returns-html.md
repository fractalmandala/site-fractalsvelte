---
title: "Writing a zero-dependency syntax highlighter that returns HTML strings"
dek: "A DOM-free tokenizer with first-class Svelte and indented Sass grammars, and three thin adapters that add no hydration cost at build time."
kind: Guide
projects: pop, pop-svelte, pop-mdsvex, pop-remark (all in the fractalpop repo)
status: all four packages - published at v0.1.0; adapters share the engine's repo
date: 2026-10-21
---

# Writing a zero-dependency syntax highlighter that returns HTML strings

The finished interface is one function. `highlight` takes a string and a language and returns a string:

```ts
import { highlight } from '@fractaldesign/pop'

const html = highlight('const ready = true', { lang: 'ts' })
```

Every token in the result is a `<span>` carrying a class and a CSS variable, for example `<span class="fp__token--keyword" style="color:var(--fp-keyword)">const</span>`. The function touches no DOM, imports no runtime dependency and gives the same bytes on a server, in a browser and in a build script. Three adapters (`pop-svelte`, `pop-mdsvex`, `pop-remark`) call it from the places where a developer actually meets code blocks. This guide follows the order in which the pieces are built: the token model, the lexer, two grammars that general highlighters treat badly, the renderer, and the adapters, with the measured cost and the failures I found along the way.

The packages are called fractalpop in the repository, and the npm scope is `@fractaldesign`. Each is at 0.1.0.

## Why a string

A highlighter that returns a string can run anywhere a string can be produced: a SvelteKit server route, a markdown preprocessor, a static build, a worker. A highlighter that returns a DOM tree needs a DOM. A highlighter that mutates a live element needs a browser, and shifts layout when it runs. Choosing the string removes all three constraints and carries one cost, which the measurements below put at 22 to 26 bytes of HTML for each byte of source before compression.

The second reason is determinism. The comment at the top of `src/shared.ts` states the design: tokens are numeric `[type, value]` pairs during lexing, and "output is an HTML string with no DOM required - so SSR and client produce identical markup". When server and client agree byte for byte, nothing needs to be reconciled at hydration, which matters for the Svelte adapter later on.

## The token model is the theming contract

The engine fixes eleven token types in one ordered array:

```ts
export const TokenTypes = [
	'identifier', 'keyword', 'string', 'class', 'property',
	'entity', 'jsxliterals', 'sign', 'comment', 'break', 'space',
] as const
```

The source comment says why the list is closed: it is "the theming contract", each type mapping to one CSS variable `--fp-<type>` and one class `fp__token--<type>`. `break` and `space` carry no colour and exist so the output reproduces the source exactly. Everything else is a colour slot, nine in all, and a theme is a block of nine custom properties. The package ships no colours of its own beyond the optional `theme` entry, so a project themes it from its own tokens:

```sass
:root
	--fp-identifier: #354150
	--fp-keyword: #f47067
	--fp-string: #00a99a
	// ... the remaining six colour slots
```

The values are those in the package README; a dark mode redefines the same variables under a mode selector.

The README gives the reason for a short list: a stable list keeps themes portable. Every extra token type is a variable that every theme author must now supply, and a highlighter with sixty scopes cannot be themed by hand. Fewer slots lose distinctions, and the grammar authors decide which distinctions survive. `class` carries several jobs: the lexer gives it capitalised names, numbers, `null` and type keywords, as the identifier branch in `core.ts` shows.

During lexing, types are indices (`T_KEYWORD = 1`, `T_STRING = 2`) and the names resolve only at render. The numeric representation exists for the hot path.

## The lexer: one pass and a ladder of cheap decisions

`tokenize` in `src/core.ts` is a single left-to-right scan over the string. At each position it asks, in order: does a comment start here, is this a literal, is it a quote, a newline, a run of whitespace, a word, a sign. The ladder for words is the part that carries the language knowledge:

```ts
const type = typeKeywords.has(normalized)
	? T_CLASS
	: keywords.has(normalized)
		? T_KEYWORD
		: lastSignificant === '.'
			? T_PROPERTY
			: /^\d/.test(value) || value === 'null' || /^\p{Lu}/u.test(value)
				? T_CLASS
				: T_IDENTIFIER
```

The snippet shows the decision order: declared type keywords first, then keywords, then "whatever follows a dot is a property", then numbers and capitalised names as classes, and identifier as the fallback. No grammar exists beyond that. A language is a `ParseOptions` object: a keyword set, a type-keyword set and a few callbacks (`onCommentStart`, `onCommentEnd`, `onLiteral`, `onQuote`) that tell the scanner where comments and literals begin and end. Go is nine lines in `src/lang/go.ts`, a keyword list, a type-keyword list and a comment style, and its header comment says the file was "generated from language keyword facts".

What this design cannot do is also visible: with `lastSignificant` as its only memory, the lexer has no notion of scope or syntax tree. It colours by shape. That limit is the price of the speed claimed below and the reason the project calls itself non-semantic.

For languages that need more than a flat scan, `ParseOptions` accepts a full `tokenize` override. The override runs the plain lexer, post-processes the token array, and returns it. The two grammars that follow use it.

## Indented Sass, where the colon is ambiguous

Indented Sass has no braces and no semicolons, and in `.sass` a colon can mean two things. In `color: red` it separates a property from a value. In `a:hover`, with children indented below, it is part of a selector. A scanner reading character by character cannot tell them apart, and braces are not there to help.

`src/lang/sass.ts` resolves it by reading the next non-blank line's indentation. Each line is classified from its indent and leading character. A line that matches `^(\$?[\w-]+)\s*:(.*)$` is a candidate declaration, and it becomes a selector if the next non-blank line is indented deeper and the text after the colon starts with a non-space:

```ts
const decl = content.match(/^(\$?[\w-]+)\s*:(.*)$/)
const isPseudoSelector = decl ? hasChildren(l) && /^\S/.test(decl[2]!) : false
```

The two conditions work together. `color: red` has a space after its colon, so it never counts as a pseudo-selector even before a deeper-indented line, and a declaration with nested properties (`font:` followed by indented children) has an empty remainder and stays a declaration. `a:hover` followed by children has a non-space after the colon plus children, so it is a selector. I ran the shipped build on a snippet containing both and `&:hover`:

```sass
$brand: hsl(212, 90%, 55%)
.card
	color: $brand
	a:hover
		color: red
	&:hover
		background: darken($brand, 8%)
```

In the output, `color` and `background` carry the `property` type, `darken` and `hsl` carry `entity`, `$brand` is a `property`, and `a`, `:`, `hover` come out as identifier, sign, identifier: a selector. The `=mixin` and `+include` forms of indented syntax have their own branch, which emits the sign, the name as `entity`, and the rest through the inline lexer. Blank lines and block comments carry state across iterations.

The failure mode of the heuristic is a selector with a colon and no children, such as a bare `a:hover` at the end of a file. That is invalid Sass anyway, so the heuristic costs nothing real. It would misfire on a nested-property declaration written without a space after the colon, and I have not seen that in the repositories.

## Svelte, three languages in one file

A `.svelte` file mixes markup, a script and a style block, and the style block can be `css`, `scss` or `sass`. `src/lang/svelte.ts` is a region splitter. A regular expression finds each `<script>` and `<style>` element, markup between them goes through a small tag lexer, script bodies go to the JavaScript or TypeScript runtime (chosen by the `lang` attribute), and style bodies go to the matching stylesheet tokenizer. The streams are concatenated in source order.

```ts
const re = /<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/gi
```

Inside markup, `{expr}` mustaches are balanced by hand with string awareness, and the block prefixes `#`, `:`, `/` and `@` (`{#if}`, `{:else}`, `{/each}`, `{@render}`) become keywords with the remaining expression delegated to the JS lexer. Attribute strings that embed `{expr}` flush the plain part, then recurse into the mustache.

I fed it a component with a TypeScript script, an `{#if}` block and a `<style lang="sass">` section. The Sass in the style block was lexed with the indentation grammar, not as CSS, and the block keywords were coloured as keywords. Two defects showed up in the same run.

First, the regular expression's `[^>]*` stops at the first `>` in the opening tag. A script with a generics attribute breaks it:

```svelte
<script lang="ts" generics="T extends Array<string>">
	let { items }: { items: T } = $props()
</script>
```

Run through the shipped build, the opening tag ends at the `>` inside `Array<string>`, the rest of the tag is mistaken for the start of the script body, and that body is coloured as a single `string` token. Generic components are common in Svelte 5, so a documentation site will hit this bug. The fix is to parse the attribute list with quote awareness instead of excluding `>`.

Second, runes stay second-class. In the plain script example, `$props()` came out as a `string`-typed `$` followed by an `identifier` named `props`. The colouring is readable and it is wrong: `$state`, `$derived` and `$props` are keywords in spirit, and a highlighter that markets "Svelte-first" should treat them as such. Both defects are observations on the build in `dist/`, dated 5 October 2026; neither appears in the README.

## The renderer: two paths

`render` in `src/shared.ts` takes the assembled lines and returns the string. When none of the three display hooks (`cx`, `mark`, `markLine`) are passed, it takes a fast path: per-line `map`, per-token template string, `encode` on the value, no objects allocated. When any hook is passed, it builds a mutable `MarkToken` or `MarkLine` for each token so the hook can change its class, style or properties, then serialises with an `attributes` helper.

The README says the hooks "control performance", and the code agrees: the fast path is real and the hook path costs per-token allocation. Choose hooks per call and keep them out of hot loops. `encode` handles five characters (`& < > " '`), so the output is safe for `innerHTML`, `{@html}` and `dangerouslySetInnerHTML`.

The cost of the string is in the bytes. I highlighted three real files from the monorepo with the shipped build and counted:

| File | Source bytes | HTML bytes | Ratio | Token spans |
| --- | --- | --- | --- | --- |
| `pop/src/shared.ts` | 8,686 | 189,689 | 21.8x | 2,477 |
| `fractalstyler/.../_07_interactions.sass` | 13,505 | 348,193 | 25.8x | 4,571 |
| `pop-svelte/src/Highlight.svelte` | 909 | 22,248 | 24.5x | 292 |

On the largest file, gzip at level 9 brings the 348,193 bytes down to 6,486 against 2,023 for the gzipped source: 3.2 times the source after compression. Stripping the inline `style` attribute from every span, which is the per-token `color:var(--fp-...)` declaration, leaves 207,722 bytes raw and 4,901 gzipped, a quarter smaller on the wire. The inline style makes the output work with no stylesheet, and the class alone would already select it. A class-only render mode would save that quarter at the price of one stylesheet rule per token type. I would add it before the next version (judgement, based on the numbers above).

## Registration and tree-shaking

The engine knows 32 languages and registers two. The default entry registers TypeScript and plaintext; `@fractaldesign/pop/full` registers all 32; a single language config is importable from `lang/<id>`. The registry is a module-level singleton shared across entry points, so a language registered through one import is visible through every other in the same app.

That arrangement lets a project that highlights only Sass and Svelte import two configs and let a bundler drop the other thirty. The adapters do not take that route: all three import from `@fractaldesign/pop/full`, so every adapter user gets every language. The 12.35 KiB minified figure in the README is a TypeScript-only bundle, as its own footnote says. A project that highlights Sass and Svelte and registers only those would, I expect, land closer to it, whereas the adapters as written ship the whole set (unmeasured). Measuring that gap is the first piece of follow-up work I would do.

## The adapters

The adapters are small: the entry files are 37 lines for mdsvex and 124 for remark, and `Highlight.svelte` is 36. Reading them shows the pattern: parse what the host gives you, call the engine, return what the host expects.

**pop-svelte** exports `Highlight`, `Code`, `Editor` and `FileTree` plus a `use:fractalpop` action. `Highlight` is the shortest and shows the idea:

```svelte
<script lang="ts">
	const lineSet = $derived(new Set(highlightLines))
	const html = $derived(
		highlight(code, { lang, cx, markLine: lineSet.size ? /* ... */ : undefined }),
	)
</script>

<pre class={`fp ${className}`.trim()} {...rest}><code class={codeClass}>{@html html}</code></pre>
```

The component computes the string in a `$derived` and renders it through `{@html}`. On the server the string is part of the page. On the client the same string is computed again during hydration, which means the engine ships in the client bundle for any page that uses a component. The README's phrase "no hydration cost" holds for the DOM, since the markup matches, and does not hold for the script: the tokenizer is downloaded and run once per instance on load. That reading comes from the component source and I have not measured the script cost.

**pop-mdsvex** runs at build time, so none of that applies. `fractalpopHighlighter(code, lang, meta)` implements mdsvex's `highlight.highlighter` hook, parses fence metadata such as `{2,4-6}` into a set of one-based line numbers, passes a `markLine` that appends `fp__line--highlighted`, and wraps the result in `<pre class="fp fp-lang--sass"><code>...</code></pre>`. One function matters more than the rest: `escapeSvelte` rewrites `{`, `}` and the backtick to numeric character references, because mdsvex hands the returned string to Svelte's compiler, which would otherwise read the braces in highlighted code as expressions. The README adds a rule worth keeping: list `mdsvex` before `vitePreprocess`, or a `<style lang="sass">` shown inside a code fence gets mistaken for a real style block.

**pop-remark** serves Markdown and MDX with one plugin, since MDX fences are the same mdast `code` nodes. It calls the engine's `generate`, which returns a hast-like tree of one element per line and one per token, and rewrites each code node with `data.hName`, `hProperties` and `hChildren` so the mdast-to-hast transform keeps it. The README warns that sanitisers will strip the token classes and inline colours by default, so `remark-html` needs `sanitize: false` or an allow-list.

Two stale lines remain in the adapter READMEs: the `pop-svelte` and `pop-remark` install commands name a package called `fractalpop` while the engine is published as `@fractaldesign/pop`. A reader who follows the copy-paste command installs the wrong thing, or nothing.

## Measured, observed, believed

The README's benchmark table compares fractalpop 0.1.0 with Sugar High 2.4.0, PrismJS 1.30.0, highlight.js 11.12.0 and Shiki 4.4.3 on generated TypeScript, measured on 13 September 2026 with Node 24.19.0 on an Apple M3 Pro. Median times for a 100 KiB file are 19.75 ms for fractalpop against 20.50 for Sugar High, 14.68 for PrismJS, 24.11 for highlight.js and 163.34 for Shiki. The minified TypeScript-only bundle is 12.35 KiB for fractalpop, 14.57 for PrismJS and 364.20 for Shiki. These are the README's figures and I did not re-run them. The README itself notes that grammars and output differ and that the table is "not a measure of highlighting quality". Read them as: the engine sits in the same speed class as the small highlighters and about eight times faster than Shiki at 100 KiB.

The test suite has nine files in `pop/test`, covering aliases, the GPU path, the highlight function, JavaScript, meta parsing, the registry, Sass, Svelte and theming. I could not run it: the test runner's native binding does not load in the Linux sandbox this article was researched in.

[Amrit: the token types (`identifier`, `keyword`, `string`, `class`, `property`, `entity`, `jsxliterals`, `sign`, `comment`, `break`, `space`) and the `cx`, `mark` and `markLine` hooks match those of [Sugar High](https://github.com/huozhi/sugar-high) by Jiachi Liu, as far as I know that library, and it is the benchmark rival the README names first. State here whether the engine descends from it. If any code was adapted, its licence (MIT, to my knowledge) requires carrying its copyright notice, and this article should credit the author by name.]

## The limitation you will hit first

The first fault a reader hits is probably the generics attribute above, followed by the unhighlighted `$props`. Past those two lies a structural limit: a lexer with one token of memory colours by shape, so a `Foo` in an expression and a `Foo` in a type annotation share a colour, as do a function call and a function definition. Anything that needs scope belongs to a different class of tool. For a documentation site that colours code blocks quickly, with a theme drawn from its own tokens and Sass as a first-class language, the trade is sound, and the fix list is short.
