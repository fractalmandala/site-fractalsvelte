<script lang="ts">
	import type { Component } from 'svelte';
	import { Code } from '@fractaldesign/pop-svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';
	import { getFamily } from '#lib/animated/catalog.js';
	import EasingControl from '#lib/animated/EasingControl.svelte';
	import VirtualGrid from '#lib/components/VirtualGrid.svelte';
	import { rail } from '#lib/animated/rail.svelte.js';

	let { data } = $props();
	const family = $derived(getFamily(data.family)!);

	const TEMPLATES = [
		'draw',
		'cascade',
		'pop',
		'spin',
		'jelly',
		'orbit',
		'assemble',
		'trace',
		'tada',
		'flip',
		'swing',
		'wave',
		'march',
		'boil',
		'glitch',
		'native-draw',
		'wipe',
		'rise',
		'iris',
		'split',
		'drop',
		'stamp'
	] as const;

	const TRIGGERS = ['hover', 'mount', 'controlled'] as const;

	let template = $state<string>('draw');
	let variant = $state<string>('');
	let size = $state(28);
	let speed = $state(1);
	let easing = $state<string | null>(null);
	let trigger = $state<(typeof TRIGGERS)[number]>('hover');
	let loop = $state(false);
	let color = $state('default');
	let search = $state('');
	let selected = $state<string | null>(null);
	let copiedImport = $state(false);
	let copiedUsage = $state(false);
	let hovered = $state<string | null>(null);

	const resolvedColor = $derived(
		color === 'default' ? undefined : color === 'theme' ? 'var(--theme-color)' : color
	);

	// dynamic icon pack
	let icons = $state<Record<string, Component>>({});
	let allNames = $state<string[]>([]);
	let loading = $state(true);

	const familyModules: Record<string, () => Promise<Record<string, Component>>> = {
		phosphor: () =>
			import('@fractaldesign/icons-animated/phosphor') as unknown as Promise<
				Record<string, Component>
			>,
		remix: () =>
			import('@fractaldesign/icons-animated/remix') as unknown as Promise<
				Record<string, Component>
			>,
		flowbite: () =>
			import('@fractaldesign/icons-animated/flowbite') as unknown as Promise<
				Record<string, Component>
			>,
		hero: () =>
			import('@fractaldesign/icons-animated/hero') as unknown as Promise<Record<string, Component>>,
		ion: () =>
			import('@fractaldesign/icons-animated/ion') as unknown as Promise<Record<string, Component>>
	};

	async function loadFamily(id: string) {
		loading = true;
		icons = {};
		allNames = [];
		selected = null;
		try {
			const loader = familyModules[id];
			if (!loader) return;
			const mod = await loader();
			const entries = Object.entries(mod).filter(
				([, v]) => typeof v === 'function' || typeof v === 'object'
			);
			icons = Object.fromEntries(entries);
			allNames = Object.keys(icons);
		} catch {
			allNames = [];
		} finally {
			loading = false;
		}
	}

	$effect(() => {
		// reset variant when family changes
		variant = getFamily(data.family)?.variants[0] ?? 'regular';
		loadFamily(data.family);
	});

	$effect(() => {
		// reset selection on search/variant change (virtual grid will auto-scroll to top)
		void search;
		void variant;
		selected = null;
	});

	const filtered = $derived(
		search.trim()
			? allNames.filter((n) => n.toLowerCase().includes(search.trim().toLowerCase()))
			: allNames
	);

	function importSnippet(icon: string): string {
		return `import { ${icon} } from '${family.importPath}';`;
	}

	function usageSnippet(icon: string): string {
		const parts: string[] = [];
		parts.push(`template="${template}"`);
		// only emit variant if not default
		if (variant && variant !== family.variants[0]) parts.push(`variant="${variant}"`);
		if (trigger !== 'hover') parts.push(`trigger="${trigger}"`);
		if (trigger === 'controlled') parts.push(`active`);
		if (loop) parts.push(`loop`);
		if (speed !== 1) parts.push(`speed={${speed}}`);
		if (easing) parts.push(`easing="${easing}"`);
		if (size !== 24) parts.push(`size={${size}}`);
		if (resolvedColor) parts.push(`color="${resolvedColor}"`);
		return `<${icon} ${parts.join(' ')} />`;
	}

	async function copyImport() {
		if (!selected) return;
		await navigator.clipboard.writeText(importSnippet(selected));
		copiedImport = true;
		setTimeout(() => (copiedImport = false), 1500);
	}
	async function copyUsage() {
		if (!selected) return;
		await navigator.clipboard.writeText(usageSnippet(selected));
		copiedUsage = true;
		setTimeout(() => (copiedUsage = false), 1500);
	}

	let copyBarEl = $state<HTMLDivElement | null>(null);

	$effect(() => {
		rail.content = sidebar;
		return () => (rail.content = null);
	});

	$effect(() => {
		function onWindowClick(e: MouseEvent) {
			if (!selected) return;
			if (copyBarEl?.contains(e.target as Node)) return;
			selected = null;
		}
		function onKeydown(e: KeyboardEvent) {
			if (e.key === 'Escape' && selected) selected = null;
		}
		window.addEventListener('click', onWindowClick);
		window.addEventListener('keydown', onKeydown);
		return () => {
			window.removeEventListener('click', onWindowClick);
			window.removeEventListener('keydown', onKeydown);
		};
	});
</script>

<svelte:head>
	<title>{family.label} · Animated Icons</title>
</svelte:head>

{#snippet sidebar()}
	<div class="box gap-xl">
		<div class="box gap-lg">
			<div class="box gap-xs">
				<span class="text-sm text-primary tt-u weight-600">Template</span>
				<div class="grid-2 gap-bs">
					<select
						class="bg-surface pad-sm text-sm"
						style="border-radius: var(--radius-sm); border: 1px solid var(--border)"
						bind:value={template}
					>
						{#each TEMPLATES as t (t)}
							<option value={t}>{t}</option>
						{/each}
					</select>
					<label class="box gap-xs text-xs xcenter border hfull ycenter radius-sm">
						<div class="row ycenter gap-xs">
							<input type="checkbox" bind:checked={loop} />
							Loop
						</div>
					</label>
				</div>
			</div>

			<div class="box gap-xs">
				<span class="text-sm text-primary tt-u weight-600">Variant</span>
				<div class="row gap-sm wrap">
					{#each family.variants as v (v)}
						<button
							type="button"
							class="button"
							data-variant={variant === v ? 'primary' : 'outline'}
							data-size="sm"
							data-shape="modern"
							onclick={() => (variant = v)}>{v}</button
						>
					{/each}
				</div>
			</div>

			<input
				class="input"
				data-variant="primary"
				data-size="bs"
				data-shape="modern"
				type="search"
				placeholder="Search {filtered.length} icons…"
				bind:value={search}
			/>

			<div class="box gap-bs">
				<label class="row ycenter gap-xs">
					<span class="text-sm text-primary" style="min-width: 2rem">Size</span>
					<input type="range" min="12" max="64" step="4" bind:value={size} class="wfull" />
					<span class="text-sm text-primary" style="min-width: 2rem">{size}px</span>
				</label>
				<label class="row ycenter gap-bs">
					<span class="text-sm text-primary" style="min-width: 3rem">Speed</span>
					<input type="range" min="0.25" max="3" step="0.25" bind:value={speed} class="wfull" />
					<span class="text-sm text-primary" style="min-width: 2rem">{speed}x</span>
				</label>
			</div>

			<div class="grid-3 gap-bs ycenter">
				<label class="box gap-xs">
					<span class="tt-u weight-600 text-primary text-xs">Trigger</span>
					<select
						class="select"
						data-size="md"
						data-variant="primary"
						data-shape="modern"
						bind:value={trigger}
					>
						{#each TRIGGERS as t (t)}
							<option value={t}>{t}</option>
						{/each}
					</select>
				</label>
				<label class="box gap-xs">
					<span class="tt-u weight-600 text-primary text-xs">Color</span>
					<select
						class="select"
						data-size="md"
						data-variant="primary"
						data-shape="modern"
						bind:value={color}
					>
						<option value="default">default</option>
						<option value="theme">theme</option>
						<option value="currentColor">currentColor</option>
						<option value="tomato">tomato</option>
						<option value="#2563eb">blue</option>
					</select>
				</label>
			</div>

			<div class="box bg-surface bt pt-bs">
				<EasingControl bind:value={easing} />
				{#if easing}
					<p class="text-xs text-primary" style="word-break: break-all">{easing}</p>
				{/if}
			</div>
		</div>
	</div>
{/snippet}

<section class="content-section narrow-half">
	<header class="page-header">
		<h1>{family.label}</h1>
	</header>
	<!-- grid -->
	<div class="box gap-lg">
		{#if loading}
			<p class="text-body text-secondary">Loading icons…</p>
		{:else if filtered.length === 0}
			<p class="text-sm text-muted">No icons match “{search}”.</p>
		{:else}
			<!-- copy bar -->
			{#if selected}
				<div bind:this={copyBarEl} class="box gap-bs">
					<CodeBlock title="Import" code={importSnippet(selected)} lang="svelte" />
					<CodeBlock title="Usage" code={usageSnippet(selected)} lang="svelte" />
				</div>
			{/if}
			<VirtualGrid
				items={filtered}
				rowHeight={124}
				gap={10}
				minColWidth={120}
				overscan={5}
				ariaLabel="{family.label} animated icons"
			>
				{#snippet item(name: string)}
					{@const Icon = icons[name]}
					<button
						type="button"
						class="icon-tile box gap-bs ycenter xcenter pad-md wfull"
						style={selected === name ? 'outline: 2px solid var(--theme-color);' : ''}
						title={name}
						onmouseenter={() => (hovered = name)}
						onmouseleave={() => {
							if (hovered === name) hovered = null;
						}}
						onclick={(e) => {
							e.stopPropagation();
							selected = name;
						}}
					>
						{#if Icon}
							<Icon
								{variant}
								{template}
								{size}
								trigger={trigger === 'hover' ? 'controlled' : trigger}
								active={trigger === 'hover' ? hovered === name : trigger === 'controlled'}
								{loop}
								{speed}
								easing={easing ?? undefined}
								color={resolvedColor}
							/>
						{/if}
						<span class="text-xs text-muted" style="word-break: break-all; text-align: center"
							>{name}</span
						>
					</button>
				{/snippet}
				{#snippet empty()}
					<p class="text-sm text-muted pad-lg">No icons.</p>
				{/snippet}
			</VirtualGrid>
			<p class="text-body-sm text-muted">
				{filtered.length.toLocaleString()} icons · virtualized · scroll inside the grid
			</p>
		{/if}
	</div>
</section>

<style>
	/* range inputs inherit theme via accent-color */
	input[type='range'] {
		accent-color: var(--theme-color);
	}
	.icon-tile {
		background: var(--bg-surface);
		border-radius: var(--radius-sm);
		border: 1px solid var(--border);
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
