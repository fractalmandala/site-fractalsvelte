<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luArrowRight } from '@fractaldesign/icons/lucide';
	import { reGithubLine, reNpmjsLine } from '@fractaldesign/icons/remix';
	import InstallTabs from './InstallTabs.svelte';
	import type { Project } from '#lib/site.js';

	let { project }: { project: Project } = $props();
</script>

<article class="box gap-bs pad-xl bg-main fs-shelf-cell">
	<a href="/{project.slug}" class="link-parent box gap-sm">
		<p class="link-title text-xl mozilla">{project.name}</p>
		<p class="text-bs lh15 text-secondary">{project.description}</p>
	</a>
	{#if project.install?.length}
		<InstallTabs lines={[{ names: project.install, dev: false }]} />
	{/if}
	<footer class="row ycenter gap-bs wrap text-sm">
		<a href="/{project.slug}" class="row ycenter gap-sm text-theme weight-600">
			Docs <Icon icon={luArrowRight} size={16} />
		</a>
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
	</footer>
</article>
