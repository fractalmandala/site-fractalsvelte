<script lang="ts">
	import CodeBlock from '#lib/components/CodeBlock.svelte';
	import InstallTabs from '#lib/components/InstallTabs.svelte';

	let { data } = $props();
</script>

<section class="content-section narrow-full">
	<header class="page-header">
		<h1 class="page-title weight-600">{data.entry.title}</h1>
		{#if data.entry.description}
			<p class="page-desc text-secondary lh16">{data.entry.description}</p>
		{/if}
	</header>
	<div class="box gap-xl">
		{#if data.entry.demo}
			<section class="box gap-md" aria-label="Live example">
				<iframe
					class="fs-demo-frame radius-sm bg-surface"
					src="/fractalsvelte-shadcn/demo/{data.entry.demo}"
					title="{data.entry.title} example"
					loading="lazy"
				></iframe>
				<CodeBlock title="{data.entry.demo}.svelte" lang="svelte" code={data.demoSource} />
			</section>
		{/if}
		<InstallTabs lines={[{ names: ['@fractaldesign/fractalsvelte-shadcn'], dev: false }]} />
		<article class="box sitedocs gap-xl">
			<data.component />
		</article>
		<p class="text-sm text-muted">Source: <code>{data.entry.sources[0]}</code></p>
	</div>
</section>
