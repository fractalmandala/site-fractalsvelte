<script lang="ts">
	import { page } from '$app/state';
	import { FAMILIES } from '#lib/animated/catalog.js';

	let { children } = $props();

	const current = $derived(page.params.family as string | undefined);
</script>

<aside class="sidebar-left py-xl">
		<nav class="nav-section box gap-bs" aria-label="Icon families">
			<p class="nav-header">Families</p>
			<div class="box gap-bs">
				<a href="/icons-animated" class="nav-link {page.url.pathname === '/icons-animated' ? 'text-theme' : ''}"
					>Overview</a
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
	</aside>
<section class="main-section">
	{@render children()}
</section>
