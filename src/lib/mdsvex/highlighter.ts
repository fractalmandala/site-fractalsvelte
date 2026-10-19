// mdsvex highlighter. Emits HTML that mirrors the chrome of
// @fractaldesign/pop-svelte's <Code> component (used by lib/components/CodeBlock.svelte
// for component docs), so every code block on the site has one look. Token spans
// come from fractalpop; the figure shell + copy button come from us. The Copy
// button is wired by one delegated listener in DocLayout.
//
// Mirroring pop-svelte's chrome lets us drop the old custom <figure> wrapping and
// use the same class names (fp-code, fp-code__pre, fp__line) the component emits.
// If pop-svelte's chrome CSS changes in a future minor, mirror those rules in
// src/lib/styles/_09_own.sass to keep this output visually consistent.
import { fractalpopHighlighter } from '@fractaldesign/pop-mdsvex';

// Same glyph as CopyButton.svelte (lucide "copy").
const COPY_ICON =
	'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';

export function highlighter(code: string, lang?: string | null, meta?: string | null): string {
	const html = fractalpopHighlighter(code, lang ?? undefined, meta ?? undefined);
	// <Code> renders the tokens as <span class="fp__line"><span class="fp__tok-...">…</span>…
	// fractalpop's mdsvex adapter returns the same token spans wrapped in <code>;
	// unwrap them so we control the wrapping ourselves.
	const tokens = html.match(/<code[^>]*>([\s\S]*)<\/code>/)?.[1] ?? html;
	const label = (lang ?? '').replace(/[^\w+-]/g, '') || 'text';
	return (
		'<figure class="box border radius-sm bg-raised minw0">' +
		'<figcaption class="row ycenter xbetween gap-sm px-sm bb text-sm text-primary bg-panel">' +
		`<span class="truncate">${label}</span>` +
		'<button type="button" data-variant="iconbox" data-size="icon-bs" class="px-xs text-secondary" aria-label="Copy code" title="Copy code" data-copy>' +
		COPY_ICON +
		'</button>' +
		'</figcaption>' +
		// Emulates pop-svelte's <Code> output: a <div class="fp-code"> shell with a
		// <pre class="fp-code__pre"><code> body. Token <span>s are class names that
		// the global fp__tok-* rules in _09_own.sass style.
		`<div class="fp-code" data-fp-code data-fp-line-numbers="false" style="--fp-padding:var(--space-sm);--fp-font-size:var(--text-md);">` +
		`<pre class="fp-code__pre"><code>${tokens}</code></pre>` +
		'</div>' +
		'</figure>'
	);
}