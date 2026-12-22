// mdsvex 1.x highlighter. Emits HTML that mirrors the chrome of
// @fractaldesign/pop-svelte's <Code> component (used by lib/components/CodeBlock.svelte
// for component docs), so every code block on the site has one look. Token spans
// come from fractalpop; the figure shell + copy button come from us. The Copy
// button is wired by one delegated listener in DocLayout.
//
// mdsvex 1.x escapes `{` and `}` itself, so we call @fractaldesign/pop's
// `highlight` directly without `escapeSvelte` to avoid double-escaping.
import { highlight, parseHighlightMeta } from '@fractaldesign/pop/full';
import type { CodeInfo } from 'mdsvex';

// Same glyph as CopyButton.svelte (lucide "copy").
const COPY_ICON =
	'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';

export function highlighter(code: string, info: CodeInfo): string | null {
	if (info.inline) return null;

	const lang = info.lang || undefined;
	const highlightLines = parseHighlightMeta(info.meta || undefined);
	const tokens = highlight(code, {
		lang,
		markLine: highlightLines.size
			? (line) => {
					if (highlightLines.has(line.index + 1)) line.className += ' fp__line--highlighted';
				}
			: undefined
	});
	const label = (info.lang ?? '').replace(/[^\w+-]/g, '') || 'text';

	return (
		'<figure class="box border radius-sm min0">' +
		'<figcaption class="row ycenter xbetween gap-sm px-sm bb text-sm text-primary bg-panel">' +
		`<span class="truncate">${label}</span>` +
		'<button type="button" data-variant="iconbox" data-size="icon-bs" class="px-xs text-secondary" aria-label="Copy code" title="Copy code" data-copy>' +
		COPY_ICON +
		'</button>' +
		'</figcaption>' +
		`<div class="fp-code" data-fp-code data-fp-line-numbers="false" style="--fp-padding:var(--space-sm);--fp-font-size:var(--text-md);">` +
		`<pre class="fp-code__pre"><code>${tokens}</code></pre>` +
		'</div>' +
		'</figure>'
	);
}
