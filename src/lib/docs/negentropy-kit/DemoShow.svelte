<script lang="ts">
	import type { Component } from 'svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';

	let {
		title,
		description,
		source,
		component: DemoComponent
	}: {
		title?: string;
		description?: string;
		source: string;
		// Demo components take no props, by the package's own contract.
		component: Component<any, any>;
	} = $props();

	let showCode = $state(false);
	const shown = $derived(source.replace(/\s*<script[^>]*>[\s\S]*?<\/script>/, '').trim());
</script>

<div data-demo class="box border radius-sm overflow-hidden">
	{#if title || description}
		<div class="box gap-sm pad-md bb bg-panel">
			{#if title}<h3 class="card-title">{title}</h3>{/if}
			{#if description}<p class="card-desc text-secondary">{description}</p>{/if}
		</div>
	{/if}
	<!-- data-negentropy scopes the package's theme to the demo (see theme.scoped.css). -->
	<div data-negentropy class="box xcenter ycenter pad-xl bg-surface">
		<DemoComponent />
	</div>
	<div class="row ycenter bt">
		<button
			type="button"
			data-variant="ghost"
			class="text-sm text-secondary"
			aria-expanded={showCode}
			onclick={() => (showCode = !showCode)}
		>
			{showCode ? 'Hide code' : 'Show code'}
		</button>
	</div>
	{#if showCode}
		<CodeBlock title="Example" lang="svelte" code={shown} />
	{/if}
</div>
