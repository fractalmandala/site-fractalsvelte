<script lang="ts">
	import { Code } from '@fractaldesign/pop-svelte';
	import { FAMILIES } from '#lib/animated/catalog.js';

	const installCode = `pnpm add @fractaldesign/icons-animated`;
	const importCode = `import { Heart } from '@fractaldesign/icons-animated/phosphor';`;
	const usageCode = `<Heart template="draw" size={32} />`;
</script>

<svelte:head>
	<title>Animated Icons · Fractalsvelte</title>
</svelte:head>

<section class="content-section narrow-wide">
	<header class="page-header">
		<h1 class="page-title">Animated Icons</h1>
		<p class="page-desc text-secondary lh16">
			Over 4,000 animated icons across 5 families. Each icon is a Svelte component with 22
			animation templates. Hover to play — or tune easing, speed, and size live.
		</p>
	</header>

	<div class="box gap-lg">
		<div class="grid-2 gap-lg">
			{#each FAMILIES as fam (fam.id)}
				<a href="/icons-animated/{fam.id}" class="card box gap-sm pad-xl" data-variant="ghost">
					<p class="card-title">{fam.label}</p>
					<p class="card-desc">{fam.description}</p>
					<div class="row gap-sm text-sm text-muted">
						<span>{fam.count} icons</span>
						<span>·</span>
						<span>{fam.variants.join(' · ')}</span>
					</div>
					<footer class="card-footer text-theme">
						<span class="text-sm">Browse →</span>
					</footer>
				</a>
			{/each}
		</div>

		<div class="box gap-bs bg-sunken pad-lg" style="border-radius: var(--radius-sm)">
			<p class="card-title">Install</p>
			<Code code={installCode} lang="sh" padding="var(--space-sm)" fontSize="var(--text-md)" />
			<Code code={importCode} lang="tsx" padding="var(--space-sm)" fontSize="var(--text-md)" />
			<Code code={usageCode} lang="tsx" padding="var(--space-sm)" fontSize="var(--text-md)" />
		</div>
	</div>
</section>
