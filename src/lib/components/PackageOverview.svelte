<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luArrowRight } from '@fractaldesign/icons/lucide';
	import { reGithubLine, reNpmjsLine } from '@fractaldesign/icons/remix';
	import InstallTabs from './InstallTabs.svelte';
	import type { packageOverview } from '#lib/package-overview.js';

	let { data }: { data: Awaited<ReturnType<typeof packageOverview>> } = $props();
	const project = $derived(data.project);
</script>

<section class="content-section narrow-full">
	<header class="page-header">
		<h1 class="page-title weight-600">{project.name}</h1>
		<p class="page-desc text-secondary lh16">{project.description}</p>
	</header>
	<div class="box gap-lg">
		{#if project.install?.length}
			<InstallTabs lines={[{ names: project.install, dev: false }]} />
		{/if}
		<nav class="row ycenter gap-bs wrap text-sm" aria-label="{project.name} links">
			{#each data.links as link (link.href)}
				<a href={link.href} class="row ycenter gap-sm text-theme weight-600">
					{link.label}
					<Icon icon={luArrowRight} size={16} />
				</a>
			{/each}
			{#if project.npmlink}
				<a
					href={project.npmlink}
					target="_blank"
					rel="noreferrer"
					class="row ycenter gap-sm text-secondary"
				>
					<Icon icon={reNpmjsLine} size={16} /> npm
				</a>
			{/if}
			{#if project.gitlink}
				<a
					href={project.gitlink}
					target="_blank"
					rel="noreferrer"
					class="row ycenter gap-sm text-secondary"
				>
					<Icon icon={reGithubLine} size={16} /> GitHub
				</a>
			{/if}
		</nav>
		{#each data.docs as doc (doc.name)}
			<article class="box sitedocs gap-xl">
				<doc.component />
			</article>
		{/each}
	</div>
</section>
