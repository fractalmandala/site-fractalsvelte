<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luArrowLeft, luArrowRight } from '@fractaldesign/icons/lucide';

	let { data } = $props();
</script>

<section class="content-section narrow-full">
	<header class="page-header">
		<h1 class="page-title weight-600">{data.title}</h1>
		<p class="page-desc text-secondary lh16">{data.description}</p>
	</header>
	<article class="box sitedocs gap-xl">
		<data.component />
		<nav class="row xbetween gap-md wrap bt pt-lg" aria-label="fractalstyler docs">
			{#if data.previous}
				<a href="/fractalstyler/docs/{data.previous.slug}" class="link-parent box gap-xs">
					<span class="row ycenter gap-xs text-body text-muted"
						><Icon icon={luArrowLeft} size={14} /> Previous</span
					>
					<span class="link-title page-heading-bs">{data.previous.title}</span>
				</a>
			{:else}
				<span></span>
			{/if}
			{#if data.next}
				<a href="/fractalstyler/docs/{data.next.slug}" class="link-parent box xright gap-xs">
					<span class="row ycenter gap-xs text-body text-muted"
						>Next <Icon icon={luArrowRight} size={14} /></span
					>
					<span class="link-title page-heading-bs">{data.next.title}</span>
				</a>
			{/if}
		</nav>
	</article>
</section>
