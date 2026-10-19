<script lang="ts">
	import type { Component } from 'svelte';
	import { Code } from '@fractaldesign/pop-svelte';
	import { getFamily } from '#lib/animated/catalog.js';
	import EasingControl from '#lib/animated/EasingControl.svelte';
	import VirtualGrid from '#lib/components/VirtualGrid.svelte';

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

	const resolvedColor = $derived(
		color === 'default' ? undefined : color === 'theme' ? 'var(--theme-color)' : color
	);

	// dynamic icon pack
	let icons = $state<Record<string, Component>>({});
	let allNames = $state<string[]>([]);
	let loading = $state(true);

	const familyModules: Record<string, () => Promise<Record<string, Component>>> = {
		phosphor: () => import('@fractaldesign/icons-animated/phosphor') as unknown as Promise<Record<string, Component>>,
		remix: () => import('@fractaldesign/icons-animated/remix') as unknown as Promise<Record<string, Component>>,
		flowbite: () => import('@fractaldesign/icons-animated/flowbite') as unknown as Promise<Record<string, Component>>,
		hero: () => import('@fractaldesign/icons-animated/hero') as unknown as Promise<Record<string, Component>>,
		ion: () => import('@fractaldesign/icons-animated/ion') as unknown as Promise<Record<string, Component>>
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
			const entries = Object.entries(mod).filter(([, v]) => typeof v === 'function' || typeof v === 'object');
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

<section class="content-section narrow-wide">
	<header class="page-header">
		<p class="text-sm text-muted">{family.label} · {family.count} icons</p>
		<h1 class="page-title">{family.label}</h1>
		<p class="page-desc text-secondary lh16">{family.description} · Hover to animate. Virtualized grid.</p>
	</header>

	<div class="box gap-xl">
		<!-- controls -->
		<div class="box gap-lg bg-sunken pad-lg" style="border-radius: var(--radius-sm)">
			<div class="box gap-bs">
				<span class="text-sm text-secondary">Template</span>
				<select
							class="bg-surface pad-sm text-sm"
					style="border-radius: var(--radius-sm); border: 1px solid var(--border)"
					bind:value={template}
				>
					{#each TEMPLATES as t (t)}
						<option value={t}>{t}</option>
					{/each}
				</select>
			</div>

			<div class="box gap-bs">
				<span class="text-sm text-secondary">Variant</span>
				<div class="row gap-sm wrap">
					{#each family.variants as v (v)}
						<button
							type="button"
							class="btn"
							data-variant={variant === v ? 'primary' : 'outline'}
							data-size="sm"
							onclick={() => (variant = v)}>{v}</button
						>
					{/each}
				</div>
			</div>

			<input
				class="bg-surface pad-sm text-sm wfull"
				style="border-radius: var(--radius-sm); border: 1px solid var(--border)"
				type="search"
				placeholder="Search {filtered.length} icons…"
				bind:value={search}
			/>

			<div class="box gap-bs">
				<label class="row ycenter gap-bs">
					<span class="text-sm text-secondary" style="min-width: 3rem">Size</span>
					<input type="range" min="12" max="64" step="4" bind:value={size} class="wfull" />
					<span class="text-sm text-secondary" style="min-width: 3rem">{size}px</span>
				</label>
				<label class="row ycenter gap-bs">
					<span class="text-sm text-secondary" style="min-width: 3rem">Speed</span>
					<input type="range" min="0.25" max="3" step="0.25" bind:value={speed} class="wfull" />
					<span class="text-sm text-secondary" style="min-width: 3rem">{speed}x</span>
				</label>
			</div>

			<div class="row gap-lg wrap">
				<label class="box gap-sm text-sm text-secondary">
					<span>Trigger</span>
					<select
						class="bg-surface pad-sm text-sm"
						style="border-radius: var(--radius-sm); border: 1px solid var(--border)"
						bind:value={trigger}
					>
						{#each TRIGGERS as t (t)}
							<option value={t}>{t}</option>
						{/each}
					</select>
				</label>
				<label class="box gap-sm text-sm text-secondary">
					<span>Color</span>
					<select
						class="bg-surface pad-sm text-sm"
						style="border-radius: var(--radius-sm); border: 1px solid var(--border)"
						bind:value={color}
					>
						<option value="default">default</option>
						<option value="theme">theme</option>
						<option value="currentColor">currentColor</option>
						<option value="tomato">tomato</option>
						<option value="#2563eb">blue</option>
					</select>
				</label>
				<label class="row ycenter gap-sm text-sm">
					<input type="checkbox" bind:checked={loop} />
					Loop
				</label>
			</div>

			<div class="box gap-bs bg-surface pad-lg" style="border-radius: var(--radius-sm)">
				<p class="text-sm text-secondary">Easing · bezier</p>
				<EasingControl bind:value={easing} />
				{#if easing}
					<p class="text-xs mono text-muted" style="word-break: break-all">{easing}</p>
				{/if}
			</div>
		</div>

		<!-- copy bar -->
		{#if selected}
			<div
				bind:this={copyBarEl}
				class="box gap-bs bg-sunken pad-lg"
				style="border-radius: var(--radius-sm)"
			>
				<div class="row ycenter xbetween gap-bs">
					<span class="text-xs text-muted">Import</span>
					<button type="button" class="btn" data-variant="ghost" data-size="sm" onclick={copyImport}
						>{copiedImport ? 'Copied!' : 'Copy import'}</button
					>
				</div>
				<Code code={importSnippet(selected)} lang="tsx" padding="var(--space-sm)" fontSize="var(--text-md)" />
				<div class="row ycenter xbetween gap-bs">
					<span class="text-xs text-muted">Usage</span>
					<button type="button" class="btn" data-variant="ghost" data-size="sm" onclick={copyUsage}
						>{copiedUsage ? 'Copied!' : 'Copy usage'}</button
					>
				</div>
				<Code code={usageSnippet(selected)} lang="svelte" padding="var(--space-sm)" fontSize="var(--text-md)" />
			</div>
		{/if}

		<!-- grid -->
		<div class="box gap-lg">
			{#if loading}
				<p class="text-body text-secondary">Loading icons…</p>
			{:else if filtered.length === 0}
				<p class="text-sm text-muted">No icons match “{search}”.</p>
			{:else}
				<VirtualGrid
					items={filtered}
					rowHeight={124}
					gap={10}
					minColWidth={120}
					height="64vh"
					overscan={5}
					ariaLabel="{family.label} animated icons"
				>
					{#snippet item(name: string)}
						{@const Icon = icons[name]}
						<button
							type="button"
							class="icon-tile box gap-bs pad-lg ycenter xcenter bg-surface wfull"
							style="border-radius: var(--radius-sm); {selected === name
								? 'outline: 2px solid var(--theme-color);'
								: ''}"
							title={name}
							onclick={(e) => {
								e.stopPropagation();
								selected = name;
							}}
						>
							{#if Icon}
								<Icon
									{variant}
									{template}
									size={size}
									trigger={trigger === 'controlled' ? 'controlled' : trigger}
									active={trigger === 'controlled'}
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
				<p class="text-body-sm text-muted">{filtered.length.toLocaleString()} icons · virtualized · scroll inside the grid</p>
			{/if}
		</div>
	</div>
</section>

<style>
	/* range inputs inherit theme via accent-color */
	input[type='range'] {
		accent-color: var(--theme-color);
	}
	.icon-tile {
		height: 100%;
	}
	.icon-tile:hover {
		background: var(--state-hover);
	}
</style>
