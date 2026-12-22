<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luArrowLeft, luArrowRight } from '@fractaldesign/icons/lucide';
	import type { guidePage } from '#lib/guide-page.js';

	let { data }: { data: Awaited<ReturnType<typeof guidePage>> } = $props();
</script>

<section class="content-section narrow-full">
	<header class="page-header">
		<h1 class="page-title weight-600">{data.title}</h1>
		{#if data.description}
			<p class="page-desc text-secondary lh16">{data.description}</p>
		{/if}
	</header>
	<article class="box sitedocs gap-xl">
		<data.component />
		<p class="text-sm text-muted">Source: <code>{data.source}</code></p>
		<nav class="row xbetween gap-md wrap bt pt-lg" aria-label="Guides">
			{#if data.previous}
				<a href={data.previous.href} class="link-parent box gap-xs">
					<span class="row ycenter gap-xs text-body text-muted"
						><Icon icon={luArrowLeft} size={14} /> Previous</span
					>
					<span class="link-title page-heading-bs">{data.previous.title}</span>
				</a>
			{:else}
				<span></span>
			{/if}
			{#if data.next}
				<a href={data.next.href} class="link-parent box xright gap-xs">
					<span class="row ycenter gap-xs text-body text-muted"
						>Next <Icon icon={luArrowRight} size={14} /></span
					>
					<span class="link-title page-heading-bs">{data.next.title}</span>
				</a>
			{/if}
		</nav>
	</article>
</section>
