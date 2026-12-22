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
	<!--do not edit "class=sitedocs" do not add to it don't touch it-->
	<article class="sitedocs">
		<data.component />
		<nav class="docs-pagination" aria-label="Animated icons docs">
			{#if data.previous}
				<a href="/fractalicons/animated/docs/{data.previous.slug}" class="link-parent box gap-xs">
					<span class="row ycenter gap-xs text-body text-muted"
						><Icon icon={luArrowLeft} size={14} /> Previous</span
					>
					<span class="link-title page-heading-bs">{data.previous.title}</span>
				</a>
			{:else}
				<span></span>
			{/if}
			{#if data.next}
				<a href="/fractalicons/animated/docs/{data.next.slug}" class="box xright gap-xs">
					<span class="row ycenter gap-xs text-sm text-muted"
						>Next <Icon icon={luArrowRight} size={14} /></span
					>
					<span class="link-title page-heading-bs">{data.next.title}</span>
				</a>
			{/if}
		</nav>
	</article>
</section>
