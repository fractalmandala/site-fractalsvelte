<script lang="ts">
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import { projects } from '#lib/site.js';
	import Heart from '#lib/icons/heart.svelte';
	import { mode } from '#lib/mode/mode.svelte.js';

	const store = mode();
	const dark = $derived(store.resolved === 'dark');
</script>

<section class="main-section">
	<section class="content-section narrow-wide">
		<section class="box xcenter gap-2xl hfull-vh-fitted ycenter pb-3xl">
			<h1 class="sr-only">fractalsvelte: Svelte 5 packages and their docs</h1>
			<span class="font-mono text-muted text-sm"
				><span class="text-theme">[</span> styling system | components | icons
				<span class="text-theme">]</span></span
			>
			{#if dark}
				<img class="landinglogo" src="/images/logotype-dark.png" alt="logo" />
			{:else}
				<img class="landinglogo" src="/images/logotype-light.png" alt="logo" />
			{/if}
			<p class="text-xl text-secondary lh16 prose">
				Five Svelte 5 packages that share one styling system: fractalstyler for the classes and
				tokens, two component libraries, 35,000+ icons, and negentropy-ui. No Tailwind needed. All
				SvelteKit.
			</p>
			<div class="row weight-600">
				Made with <Heart /> for SvelteKit.
			</div>
			<div class="row xcenter gap-sm wrap">
				<a href="#packages" class="btn tt-u weight-500" data-variant="primary" data-shape="square"
					>Packages</a
				>
			</div>
		</section>
		<section class="box gap-lg pb-3xl">
			<SectionHead id="packages" eyebrow="@fractaldesign on npm" title="Packages">
				Each package has its install command, its docs here, and its source on GitHub.
			</SectionHead>
			<div class="grid-2 fs-shelf">
				{#each projects as project (project.slug)}
					<ProjectCard {project} />
				{/each}
				<a href="/llms.txt" class="link-parent box gap-sm pad-xl bg-main fs-shelf-cell">
					<p class="link-title text-xl mozilla">For agents</p>
					<p class="text-bs lh15 text-secondary">
						Every page here as an llms.txt index, and every README and guide in llms-full.txt.
					</p>
				</a>
			</div>
		</section>
	</section>
</section>
