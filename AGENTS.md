# AGENTS

The top of the README in every project must have:

name - name of project
description - 1 line description
type - sveltekit/gpui/site/ext/other
//when relevant:
gitlink - 
npmlink - 
url - 

1. Every project must have README.md, AGENTS.md (this file and its contents), and if relevant DESIGN.md; and if/when published on NPM/githun a LICENSE if relevant
2. Readme must contain commands for run dev, run desktop, run build, build .dmg.

3. When beginning a new project:
	- `pnpm add -D sass` && `pnpm add -D @fractaldesign/fractalstyler`
	- `https://www.npmjs.com/package/@fractaldesign/fractalstyler` and `import '@fractaldesign/fractalstyler/css'` into root layout
	- add an entry for this project in `/Users/amrit/ars-docs/alldocs/04canonicals/project-tracker.json`
	- Use and follow DESIGN.md
	
4. Do not initiate git or push to github unless user instructs.

5. When developing, load and use poteto-mode - `/Users/amrit/ars-docs/alldocs/90skills/pstack/skills/poteto-mode`

6. Code snippets — use the pop packages. Every code panel on the site (docs, library index, machines-ui examples, icons routes, markdown content) is rendered by `@fractaldesign/pop-svelte`'s `<Code>` component, with one set of token styles and one chrome. The site uses three packages:

	- `@fractaldesign/pop` — runtime highlighter, no DOM. `import { highlight, canonicalizeLang } from '@fractaldesign/pop/full'`.
	- `@fractaldesign/pop-mdsvex` — `fractalpopHighlighter(code, lang, meta)` for the mdsvex pipeline (markdown fences).
	- `@fractaldesign/pop-svelte` — Svelte components. `import { Code, Highlight, Editor, FileTree } from '@fractaldesign/pop-svelte'`.

	### Install

	The three packages are workspace siblings. From the app folder:

	```
	pnpm add -D @fractaldesign/pop @fractaldesign/pop-mdsvex @fractaldesign/pop-svelte
	```

	(If `pnpm add` is a no-op because the workspace already pins them, use `pnpm add -D <pkg>@<version> --workspace-root=false`.)

	### Vite config

	`@fractaldesign/pop-svelte` ships raw `.svelte` source in its `dist/` and its `index.js` re-exports them. Node's ESM loader can't handle `.svelte` re-exports in SSR. Force Vite to bundle it:

	```ts
	// vite.config.ts
	export default defineConfig({
		ssr: { noExternal: ['@fractaldesign/pop-svelte'] },
		// ...
	});
	```

	### Use

	**Static snippets (server-rendered, e.g. inside `+page.ts` load):** return the raw code + language; the component highlights at render time.

	```ts
	// +page.ts
	export const load = () => ({
		snippet: { code: `export const hello = 'world';`, lang: 'ts' }
	});
	```

	```svelte
	<!-- +page.svelte -->
	<script lang="ts">
		import { CodeBlock } from '$lib/components/CodeBlock.svelte';
		let { data } = $props();
	</script>

	<CodeBlock title="example" code={data.snippet.code} lang={data.snippet.lang} />
	```

	`CodeBlock` is the site-wide wrapper at `src/lib/components/CodeBlock.svelte`. It renders pop-svelte's `<Code>` inside a `<figure>` with a figcaption (title + copy button) and passes the project's spacing/font tokens. Use it everywhere — component docs, library index, machines-ui examples, icons routes.

	**Dynamic snippets (depend on `$state`, e.g. icons/[family] usage):** render `<Code>` directly. Don't pre-bake HTML.

	```svelte
	<script lang="ts">
		import { Code } from '@fractaldesign/pop-svelte';
		let size = $state(24);
		const snippet = $derived(`<Icon icon={Cog} size={${size}} />`);
	</script>

	<Code code={snippet} lang="svelte" padding="var(--space-sm)" fontSize="var(--text-md)" />
	```

	**Markdown fences (mdsvex content):** the highlighter at `src/lib/mdsvex/highlighter.ts` is wired into `src/lib/mdsvex/config.ts` and emits the same `<figure>` + `<figcaption>` + pop-chrome structure that `<CodeBlock>` produces, so fenced code blocks look identical to the rest of the site. If you change one, change the other.

	### Token CSS

	pop-svelte's `<Code>` renders scoped CSS (`.fp-code`, `.fp-code__pre`, `.fp__line`, `.fp__token--*`). Mdsvex fences inject raw HTML via `{@html ...}`, so the scoped styles don't reach them. Mirror the chrome into `src/lib/styles/_09_own.sass` (under the `.fp-code` block) so mdsvex HTML inherits the same look. Same class names = same CSS, both code paths.

	### Don'ts

	- Don't write raw `<pre><code>` blocks anywhere. Use `<CodeBlock>` (with title + copy button) or `<Code>` (when there's no title to show, e.g. inline within a controls panel).
	- Don't pre-highlight to HTML and pass it via `{@html}`. Pass `code` + `lang` and let `<Code>` do the work.
	- Don't invent a new snippet container. The `box border radius-sm bg-raised` figure shell is the one and only shape.
	- Don't use a template-literal dynamic import for subpath packages: `` import(`@fractaldesign/icons/${id}`) ``. Bare specifiers don't resolve in the browser, and Vite will warn "cannot be analyzed" and leave the import as a runtime error. For dynamic-by-key loading, use `import.meta.glob('/abs/path/*.js')` to register every subpath statically, then call the right loader at runtime.

## Knowledge

For GPUI, you have access to `/Users/amrit/ars-docs/alldocs/04canonicals/gpui-wiki`.
You can use the skills at `/Users/amrit/ars-docs/alldocs/90skills`

<!-- IJFW-MEMORY-START -->
Project memory at .ijfw/memory/. Call `ijfw_memory_prelude` for full context.
<!-- IJFW-MEMORY-END -->

<!-- IJFW-AGENTS-START -->
No project agents yet. Run `ijfw team` to set them up.
<!-- IJFW-AGENTS-END -->
