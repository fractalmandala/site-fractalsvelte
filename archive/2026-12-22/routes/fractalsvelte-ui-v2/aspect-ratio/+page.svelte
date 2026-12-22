<script lang="ts">
	import { AspectRatio, axisProp, demoValues, hasDemo } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';

	const ratios = ['16-9', '4-3', '1-1'] as const;
</script>

<ComponentDoc slug="aspect-ratio">
	<div class="box gap-lg">
		{#if hasDemo('aspect-ratio', 'ratio')}
			<section class="box gap-md">
				<h3 id="ratios" class="page-heading-bs text-primary">Ratios</h3>
				<div class="row wrap gap-md">
					{#each ratios as ratio (ratio)}
						<div class="measure-xs">
							<AspectRatio {ratio} surface="elevated"><span class="text-body-sm">{ratio}</span></AspectRatio>
						</div>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('aspect-ratio', 'surface')}
			<section class="box gap-md">
				<h3 id="surfaces" class="page-heading-bs text-primary">Surfaces</h3>
				<div class="row wrap gap-md">
					{#each demoValues('aspect-ratio', 'surface') as surface (surface)}
						<div class="measure-xs">
							<AspectRatio ratio="16-9" {...axisProp('aspect-ratio', 'surface', surface)}>
								<span class="text-body-sm">{surface}</span>
							</AspectRatio>
						</div>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('aspect-ratio', 'shape')}
			<section class="box gap-md">
				<h3 id="shapes" class="page-heading-bs text-primary">Shapes</h3>
				<div class="row wrap gap-md">
					{#each demoValues('aspect-ratio', 'shape') as shape (shape)}
						<div class="measure-xs">
							<AspectRatio
								ratio="16-9"
								{...axisProp('aspect-ratio', 'shape', shape)}
								surface="elevated"
							>
								<span class="text-body-sm">{shape}</span>
							</AspectRatio>
						</div>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</ComponentDoc>
