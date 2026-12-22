<script lang="ts">
	import ApiReference from '#lib/vendor/fractalsvelte-ui/workbench/ApiReference.svelte';
	import CommentsNotes from '#lib/vendor/fractalsvelte-ui/workbench/CommentsNotes.svelte';
	import InstallTabs from '#lib/components/InstallTabs.svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';

	let { data } = $props();
	const importLine = $derived(
		`import { ${data.entry.parts?.[0]?.split('.')[0] ?? data.entry.title.replace(/\s/g, '')} } from '@fractaldesign/fractalsvelte-ui/${data.entry.slug}';`
	);
</script>

<section class="content-section narrow-full box gap-xl">
	{#if data.component}
		<data.component />
	{:else}
		<header class="page-header">
			<h1 class="page-title">{data.entry.title}</h1>
		</header>
		<ApiReference source={data.api} />
		<CommentsNotes source={data.comments} />
	{/if}
	<section class="box gap-md">
		<h2 class="page-heading-bs">Install and import</h2>
		<InstallTabs
			lines={[
				{ names: ['@fractaldesign/fractalsvelte-ui', '@fractaldesign/fractalstyler'], dev: false }
			]}
		/>
		<CodeBlock title="Import" lang="ts" code={importLine} />
	</section>
</section>
