<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import LibraryNav from './LibraryNav.svelte';
	import Toc from './Toc.svelte';
	import type { TocEntry } from '#lib/content.js';
	import type { NavGroup } from '#lib/packages.js';

	let {
		title,
		base,
		groups,
		children
	}: { title: string; base: string; groups: NavGroup[]; children: Snippet } = $props();

	const toc = $derived((page.data as { toc?: TocEntry[] }).toc ?? []);
</script>

<aside class="sidebar-left py-xl pr-sm">
	<LibraryNav {title} {base} {groups} />
</aside>
<section class="main-section">
	{@render children()}
</section>
<aside class="sidebar-right py-xl pl-bs">
	{#if toc.length}
		<Toc entries={toc} />
	{/if}
</aside>
