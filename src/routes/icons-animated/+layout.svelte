<script lang="ts">
	import { page } from '$app/state';
	import { FAMILIES } from '#lib/animated/catalog.js';
	import { animatedDocGroups } from '#lib/docs/icons-animated-docs.js';
	import Toc from '#lib/components/Toc.svelte';
	import { rail } from '#lib/animated/rail.svelte.js';
	import type { TocEntry } from '#lib/content.js';
	import RightShare from '#lib/components/RightShareButtons.svelte'
	import { ToastStack, type ToastItem } from '@fractaldesign/fractalsvelte-ui';

	let { children } = $props();

	const current = $derived(page.params.family as string | undefined);
	const isDocRoute = $derived(page.route.id === '/icons-animated/docs/[doc]');
	const toc = $derived((page.data as { toc?: TocEntry[] }).toc ?? []);

	let toasts = $state<ToastItem[]>([]);

</script>

<aside class="sidebar-left py-xl pr-md">
	<div class="box gap-lg">
		<nav class="nav-section box gap-bs" aria-label="Icon families">
			<div class="box">
				<a
					href="/icons-animated"
					class="nav-link {page.url.pathname === '/icons-animated' ? 'text-theme' : ''}">Overview</a
				>
				{#each FAMILIES as fam (fam.id)}
					{@const active = current === fam.id}
					<a
						href="/icons-animated/{fam.id}"
						class="nav-link {active ? 'text-theme' : ''}"
						aria-current={active ? 'page' : undefined}
					>
						{fam.label}
						<span class="text-muted text-sm">· {fam.count}</span>
					</a>
				{/each}
			</div>
		</nav>
		{#each animatedDocGroups as group (group.name)}
			<nav class="nav-section box gap-bs" aria-label="{group.label} docs">
				<p class="nav-header tt-u text-muted">{group.label}</p>
				<div class="box">
					{#each group.docs as doc (doc.slug)}
						{@const active = page.params.doc === doc.slug}
						<a
							href="/icons-animated/docs/{doc.slug}"
							class="nav-link {active ? 'text-theme' : ''}"
							aria-current={active ? 'page' : undefined}
						>
							{doc.title}
						</a>
					{/each}
				</div>
			</nav>
		{/each}
	</div>
</aside>
<section class="main-section">
	{@render children()}
</section>
{#if isDocRoute}
	<aside class="sidebar-right py-xl pl-bs">
		{#if toc.length}
			<Toc entries={toc} />
		{/if}
		<RightShare/>
	</aside>
{:else if rail.content}
	<aside class="sidebar-right py-xl">
		{@render rail.content()}
	</aside>
{/if}

<ToastStack
	position="bottom-right"
	{toasts}
	ondismiss={(id) => (toasts = toasts.filter((t) => t.id !== id))}
/>
