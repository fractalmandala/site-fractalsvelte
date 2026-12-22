<script lang="ts">
	import { Input } from '@fractaldesign/fractalsvelte-ui';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';
	import { ALL_COMPONENTS, BASE_PATH, COMPONENT_GROUPS, OVERVIEW_SEO } from '#lib/docs/fractalsvelte-ui-docs.js';

	const installCode = `pnpm add @fractaldesign/fractalsvelte-ui
pnpm add -D @fractaldesign/fractalstyler`;

	const setupCode = `<script lang="ts">
	import '@fractaldesign/fractalstyler/styles';
	import '@fractaldesign/fractalsvelte-ui/styles';
	import { Toaster } from '@fractaldesign/fractalsvelte-ui';

	let { children } = $props();
<\/script>

{@render children()}
<Toaster />`;

	const htmlCode = `<html lang="en" data-mode="light">`;

	const useCode = `<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui';
<\/script>

<Button variant="primary" size="h-lg" shape="modern">Get started</Button>`;

	let query = $state('');

	const filtered = $derived.by(() => {
		const q = query.trim().toLowerCase();
		return COMPONENT_GROUPS.map((g) => ({
			...g,
			items: q
				? g.items.filter(
						(c) =>
							c.name.toLowerCase().includes(q) ||
							c.slug.toLowerCase().includes(q) ||
							c.description.toLowerCase().includes(q)
					)
				: g.items
		})).filter((g) => g.items.length > 0);
	});
</script>

<section class="content-section narrow-full">
	<header class="page-header">
		<Breadcrumbs crumbs={OVERVIEW_SEO.breadcrumbs ?? []} />
		<h1 class="page-title">Fractalsvelte UI</h1>
		<p class="page-desc text-secondary lh16">
			Accessible Svelte 5 UI components built on bits-ui and styled exclusively with fractalstyler.
		</p>
	</header>

	<article class="box sitedocs gap-xl">
		<section class="box gap-lg">
			<h2 id="setup" class="page-heading-xl text-primary">Set Up</h2>
			<p class="text-body text-secondary lh15">
				Install the library alongside fractalstyler, then import both stylesheets once in your root layout.
			</p>
			<div class="box gap-bs">
				<CodeBlock title="terminal" code={installCode} lang="bash" />
				<CodeBlock title="src/routes/+layout.svelte" code={setupCode} lang="svelte" />
				<CodeBlock title="src/app.html" code={htmlCode} lang="html" />
				<CodeBlock title="+page.svelte" code={useCode} lang="svelte" />
			</div>
		</section>

		<section class="box gap-lg">
			<h2 id="components" class="page-heading-xl text-primary">Components</h2>
			<Input
				type="search"
				size="h-lg"
				shape="modern"
				placeholder="Filter {ALL_COMPONENTS.length} components..."
				aria-label="Filter components"
				bind:value={query}
			/>

			{#each filtered as group (group.id)}
				<section class="box gap-bs">
					<h3 id={group.id} class="page-heading-lg text-primary">{group.label}</h3>
					<div class="grid-3 gap-bs">
						{#each group.items as item (item.slug)}
							<a
								href="{BASE_PATH}/{item.slug}"
								class="link-parent box gap-sm pad-md radius-sm bg-surface"
							>
								<span class="link-title card-title text-primary">{item.name}</span>
								<span class="card-desc text-secondary lh15">{item.description}</span>
							</a>
						{/each}
					</div>
				</section>
			{:else}
				<p class="text-body text-secondary" role="status" aria-live="polite">No component matches “{query}”.</p>
			{/each}
		</section>
	</article>
</section>
