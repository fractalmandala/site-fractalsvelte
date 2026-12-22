<script lang="ts">
	import { modeScript } from '#lib/mode/mode.svelte.js';
	import Seo from '#lib/components/Seo.svelte';

	// Site chrome and styles live in (site)/+layout.svelte; (demo) routes render
	// a package's examples alone, with only that package's stylesheet.
	let { children } = $props();
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script>${modeScript()}<\x2fscript>`}
</svelte:head>

<Seo />

{@render children()}
