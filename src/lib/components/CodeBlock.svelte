<script lang="ts">
	// Site-wide snippet renderer. Wraps @fractaldesign/pop-svelte's <Code> so every
	// code panel on the site shares one set of token styles and one chrome.
	// The shape `{ title, code, lang }` matches the `Code` type that flows out of
	// lib/server/docs/load.ts.
	import { Code } from '@fractaldesign/pop-svelte';
	import CopyButton from './CopyButton.svelte';

	let {
		title,
		code,
		lang,
		class: className = ''
	}: { title: string; code: string; lang: string; class?: string } = $props();
</script>

<figure class="box border radius-sm bg-raised minw0 {className}">
	<figcaption class="row ycenter xbetween gap-sm px-sm bb text-sm text-primary bg-panel">
		<span class="truncate">{title}</span>
		<CopyButton text={code} label="Copy code" />
	</figcaption>
	<Code {code} {lang} padding="var(--space-sm)" fontSize="var(--text-md)" />
</figure>