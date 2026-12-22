<script lang="ts">
	import type { Snippet } from 'svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';

	let {
		title,
		description,
		code,
		lang = 'svelte',
		children
	}: {
		title?: string;
		description?: string;
		code: string;
		lang?: string;
		children: Snippet;
	} = $props();

	let showCode = $state(false);
</script>

<div data-demo class="box border radius-sm overflow-hidden">
	{#if title || description}
		<div class="box gap-sm pad-md bb bg-panel">
			{#if title}<h3 class="card-title">{title}</h3>{/if}
			{#if description}<p class="card-desc text-secondary">{description}</p>{/if}
		</div>
	{/if}
	<div data-negentropy class="row wrap xcenter ycenter pad-xl bg-surface">
		{@render children()}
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
		<CodeBlock title={lang} {lang} {code} />
	{/if}
</div>
