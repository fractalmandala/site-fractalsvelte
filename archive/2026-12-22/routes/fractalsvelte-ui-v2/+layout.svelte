<script lang="ts">
	import '@fractaldesign/fractalsvelte-ui/styles';
	import { page } from '$app/state';
	import { Toaster } from '@fractaldesign/fractalsvelte-ui';
	import LibraryNav from '#lib/components/LibraryNav.svelte';
	import Toc from '#lib/components/Toc.svelte';
	import type { LayoutProps } from './$types';
	import { BASE_PATH, findComponent, NAV_GROUPS, OVERVIEW_TOC } from '#lib/docs/fractalsvelte-ui-docs.js';

	let { children }: LayoutProps = $props();

	const activeSlug = $derived.by(() => {
		const path = page.url.pathname.replace(/\/+$/, '');
		if (path === BASE_PATH) return null;
		return path.startsWith(`${BASE_PATH}/`) ? path.slice(BASE_PATH.length + 1) : null;
	});

	const toc = $derived(activeSlug ? (findComponent(activeSlug)?.toc ?? []) : OVERVIEW_TOC);
</script>

<aside class="sidebar-left py-xl pr-sm">
	<LibraryNav title="Fractalsvelte UI" base={BASE_PATH} groups={NAV_GROUPS} />
</aside>

<section class="main-section">
	{@render children()}
</section>

<aside class="sidebar-right py-xl pl-bs">
	{#if toc.length}
		<Toc entries={toc} />
	{/if}
</aside>

<Toaster />
