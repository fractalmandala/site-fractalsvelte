<script lang="ts">
	import { page } from '$app/state';
	import { families } from '#lib/icons/catalog.js';

	let { children } = $props();

	const isActive = (href: string) =>
		page.url.pathname === href || page.url.pathname.startsWith(href + '/');
</script>

<aside class="sidebar-left py-xl pr-sm">
	<nav class="nav-section box gap-bs" aria-label="Families">
		<div class="box">
			{#each families as family (family.id)}
				{@const href = `/fractalicons/icons/${family.id}`}
				{@const active = isActive(href)}
				<a
					{href}
					class="nav-link {active ? 'text-theme' : 'text-primary'}"
					aria-current={active ? 'page' : undefined}
				>
					<span class="row xbetween ycenter gap-sm wfull">
						<span class="truncate">{family.label}</span>
						<span class="text-muted text-xs">{family.count}</span>
					</span>
				</a>
			{/each}
		</div>
	</nav>
</aside>
<section class="main-section">
	{@render children()}
</section>
