<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Icon } from '@fractaldesign/icons';
	import { luArrowLeft, luArrowRight } from '@fractaldesign/icons/lucide';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';
	import {
		BASE_PATH,
		getComponent,
		prevNextOf,
		seoForComponent,
		stylePropsOf,
		type DocumentedSlug
	} from '#lib/docs/fractalsvelte-ui-docs.js';

	let { slug, children }: { slug: DocumentedSlug; children: Snippet } = $props();

	const meta = $derived(getComponent(slug));
	const styleProps = $derived(stylePropsOf(slug));
	const nav = $derived(prevNextOf(slug));
	const crumbs = $derived(seoForComponent(slug).breadcrumbs ?? []);
</script>

<section class="content-section narrow-full">
	<header class="page-header">
		<Breadcrumbs {crumbs} />
		<h1 class="page-title">{meta.name}</h1>
		<p class="page-desc text-secondary lh16">{meta.description}</p>
	</header>

	<article class="box sitedocs gap-xl">
		<CodeBlock title="import" code={meta.importCode} lang="ts" />

		<section class="box gap-lg">
			<h2 id="preview" class="page-heading-xl text-primary">Preview</h2>
			<div class="box gap-lg pad-lg bg-surface radius-md">
				{@render children()}
			</div>
		</section>

		<section class="box gap-lg">
			<h2 id="usage" class="page-heading-xl text-primary">Usage</h2>
			<CodeBlock title="+page.svelte" code={meta.usageCode} lang="svelte" />
		</section>

		{#if styleProps.length}
			<section class="box gap-lg">
				<h2 id="styling-props" class="page-heading-xl text-primary">Styling props</h2>
				<p class="text-body text-secondary lh15">
					Accepted fractalstyler axes and values declared in <code class="bg-panel radius-xs px-xs text-sm text-primary">COMPONENT_SPEC['{meta.slug}']</code>.
				</p>
				<div class="grid-2 gap-bs">
					{#each styleProps as axis (axis.key)}
						<div class="box gap-sm pad-md bg-surface radius-sm">
							<div class="row ycenter xbetween gap-sm">
								<code class="text-primary weight-600">{axis.key}</code>
								{#if axis.defaultValue !== undefined}
									<span class="text-body-sm text-muted">default <code>{axis.defaultValue || '(none)'}</code></span>
								{/if}
							</div>
							<div class="row ycenter gap-sm wrap">
								{#each axis.values as val (val)}
									{@const label = val || '(none)'}
									{@const isDefault = val === axis.defaultValue}
									<code class={['tag mincurved text-xs bg-panel', isDefault ? 'text-theme weight-600' : 'text-secondary']}>
										{label}
									</code>
								{/each}
							</div>
						</div>
					{/each}
				</div>
			</section>
		{/if}

		<section class="box gap-lg">
			<h2 id="props" class="page-heading-xl text-primary">Props</h2>
			{#if meta.extendsAttr}
				<p class="text-body text-secondary lh15">
					Also spreads standard <code class="bg-panel radius-xs px-xs text-sm text-primary">{meta.extendsAttr}</code> onto the root element.
				</p>
			{/if}
			<div class="scroll-x radius-sm" tabindex="0" role="region" aria-label="{meta.name} props">
				<table class="data-table">
					<thead>
						<tr>
							<th scope="col">Name</th>
							<th scope="col">Type</th>
							<th scope="col">Default</th>
							<th scope="col">Description</th>
						</tr>
					</thead>
					<tbody>
						{#each meta.props as prop (prop.name)}
							<tr>
								<td>
									<span class="row ycenter gap-sm wrap">
										<code class="text-primary weight-500">{prop.name}</code>
										{#if prop.required}
											<span class="badge mincurved text-xs bg-panel text-warning">required</span>
										{/if}
									</span>
								</td>
								<td><code class="text-secondary text-sm">{prop.type}</code></td>
								<td><code class="text-muted text-sm">{prop.default ?? '—'}</code></td>
								<td class="text-body-sm text-secondary lh15">{prop.description}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</section>

		<nav class="row xbetween gap-md wrap bt pt-lg" aria-label="Previous and next component">
			{#if nav.previous}
				<a href="{BASE_PATH}/{nav.previous.slug}" class="link-parent box gap-sm">
					<span class="row ycenter gap-sm text-body-sm text-muted">
						<Icon icon={luArrowLeft} size={14} /> Previous
					</span>
					<span class="link-title page-heading-bs">{nav.previous.name}</span>
				</a>
			{:else}
				<span></span>
			{/if}
			{#if nav.next}
				<a href="{BASE_PATH}/{nav.next.slug}" class="link-parent box xright gap-sm">
					<span class="row ycenter gap-sm text-body-sm text-muted">
						Next <Icon icon={luArrowRight} size={14} />
					</span>
					<span class="link-title page-heading-bs">{nav.next.name}</span>
				</a>
			{/if}
		</nav>
	</article>
</section>
