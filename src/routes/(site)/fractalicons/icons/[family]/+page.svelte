<script lang="ts">
	import { page } from '$app/state';
	import { Icon } from '@fractaldesign/icons';
	import type { IconData, AnimationTrigger } from '@fractaldesign/icons';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import { toExportName } from '#lib/icons/catalog.js';
	import VirtualGrid from '#lib/components/VirtualGrid.svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let query = $state('');
	let size = $state(24);
	let trigger = $state<AnimationTrigger>('load');
	let selected = $state<IconData | null>(null);
	let copied = $state<'import' | 'usage' | null>(null);
	let icons = $state<IconData[]>([]);
	let loading = $state(true);
	let errorMsg = $state<string | null>(null);
	const family = $derived(data.family);
	const isMaterial = $derived(family.id === 'materialanim');

	let routeSegments = $derived(page.url.pathname.split('/').filter(Boolean));
	const breadcrumbItems = $derived([
		{ label: 'Home', href: '/' },
		...routeSegments.map((segment, i) => ({
			label:
				i === routeSegments.length - 1
					? family.label
					: segment.charAt(0).toUpperCase() + segment.slice(1),
			href: '/' + routeSegments.slice(0, i + 1).join('/')
		}))
	]);

	// Static enumeration of every family subpath at build time. Vite rewrites
	// each `import('@fractaldesign/icons/<family>')` to a code-split chunk that
	// loads only when requested. Don't replace this with a template-string
	// dynamic import — bare specifiers don't resolve in the browser.
	const familyLoaders = import.meta.glob<Record<string, IconData>>(
		'/node_modules/@fractaldesign/icons/dist/*.js'
	);

	// Load icons for this family dynamically
	$effect(() => {
		const id = family.id;
		loading = true;
		errorMsg = null;
		icons = [];
		selected = null;

		const loader = familyLoaders[`/node_modules/@fractaldesign/icons/dist/${id}.js`];
		if (!loader) {
			errorMsg = `No icon bundle for “${id}”.`;
			loading = false;
			return;
		}
		loader()
			.then((mod) => {
				const values = Object.values(mod) as unknown[];
				const candidates = values.filter(
					(v): v is IconData =>
						!!v &&
						typeof v === 'object' &&
						'name' in (v as object) &&
						'body' in (v as object) &&
						'viewBox' in (v as object)
				);
				// dedupe by icon.name (each icon exported twice: short prefix and long alias)
				const seen = new Map<string, IconData>();
				for (const ic of candidates) {
					if (!seen.has(ic.name)) seen.set(ic.name, ic);
				}
				icons = Array.from(seen.values());
				loading = false;
			})
			.catch((e) => {
				errorMsg = String(e?.message ?? e);
				loading = false;
			});
	});

	const filtered = $derived(
		query.trim() === ''
			? icons
			: icons.filter((ic) => ic.name.toLowerCase().includes(query.toLowerCase()))
	);

	function selectIcon(ic: IconData) {
		selected = ic;
		copied = null;
	}

	const exportName = $derived(selected ? toExportName(family.prefix, selected.name) : '');
	const importSnippet = $derived(
		selected ? `import { ${exportName} } from '@fractaldesign/icons/${family.id}';` : ''
	);
	const usageSnippet = $derived(
		selected
			? `<Icon icon={${exportName}} size={${size}}${isMaterial && trigger !== 'load' ? ` trigger="${trigger}"` : ''} />`
			: ''
	);

	async function copyText(text: string, kind: 'import' | 'usage') {
		await navigator.clipboard.writeText(text);
		copied = kind;
		setTimeout(() => {
			if (copied === kind) copied = null;
		}, 1600);
	}
</script>

<section class="content-section narrow-half">
	<header class="page-header">
		<Breadcrumbs crumbs={breadcrumbItems.map((c) => ({ name: c.label, path: c.href }))} />
		<h1 class="page-title mt-md">{family.label}</h1>
		<p class="page-desc text-secondary lh16">
			{family.count.toLocaleString()} icons · prefix {family.prefix} · /{family.id}
			{#if loading}
				— loading…
			{:else if icons.length}
				— showing {filtered.length.toLocaleString()} matches (virtualized)
			{/if}
		</p>
	</header>

	<article class="box sitedocs gap-bs">
		<!-- controls -->
		<div class="grid-2 gap-lg">
			<input
				id="icon-search"
				class="input"
				data-variant="primary"
				data-size="lg"
				placeholder="Search icons…"
				data-shape="modern"
				bind:value={query}
				autocomplete="off"
				spellcheck={false}
			/>
			<div class="box">
				<input
					id="icon-size"
					class="input"
					data-variant="primary"
					data-size="bs"
					type="range"
					min="12"
					max="64"
					step="1"
					bind:value={size}
				/>
				<div class="row xbetween">
					<span class="text-xs text-muted">12</span>
					<span class="text-xs text-muted">64</span>
				</div>
			</div>
		</div>

		<!-- selected / copy bar -->
		{#if selected}
			<div class="grid-2 gap-bs">
				<CodeBlock title="svelte" code={importSnippet} lang="shell" />
				<CodeBlock title="svelte" code={usageSnippet} lang="shell" />
			</div>
		{/if}

		<!-- grid -->
		<div class="box gap-lg">
			{#if loading}
				<p>Loading icons…</p>
			{:else if errorMsg}
				<p>{errorMsg}</p>
			{:else if filtered.length === 0}
				<p>No icons match “{query}”.</p>
			{:else}
				<VirtualGrid
					items={filtered}
					rowHeight={112}
					gap={12}
					minColWidth={110}
					overscan={6}
					ariaLabel="{family.label} icons"
				>
					{#snippet item(ic: IconData)}
						<button
							type="button"
							class="icon-tile box gap-bs ycenter xcenter pad-md wfull"
							data-variant="outline"
							class:selected={selected?.name === ic.name}
							onclick={() => selectIcon(ic)}
							aria-label="Select {ic.name}"
							title={ic.name}
						>
							<Icon icon={ic} {size} {trigger} />
							<span class="text-xs text-center wfull text-secondary">{ic.name}</span>
						</button>
					{/snippet}
					{#snippet empty()}
						<p>No icons.</p>
					{/snippet}
				</VirtualGrid>
			{/if}
		</div>
	</article>
</section>

<style>
	.icon-tile {
		background: var(--bg-surface);
		border-radius: var(--radius-sm);
		height: 100%;
		cursor: pointer;
		text-align: center;
	}
	.icon-tile:hover {
		background: var(--state-hover);
	}
	.icon-tile.selected {
		background: var(--state-selected);
		outline: 2px solid var(--theme-color);
		outline-offset: -1px;
	}
	.preview-box {
		flex-shrink: 0;
	}
</style>
