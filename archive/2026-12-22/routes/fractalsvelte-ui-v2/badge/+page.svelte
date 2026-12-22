<script lang="ts">
	import { axisProp, Badge, demoValues, hasDemo } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';
</script>

<ComponentDoc slug="badge">
	<div class="box gap-lg">
		{#if hasDemo('badge', 'variant')}
			<section class="box gap-md">
				<h3 id="variants" class="page-heading-bs text-primary">Variants</h3>
				<div class="row wrap gap-sm ycenter">
					{#each demoValues('badge', 'variant') as variant (variant)}
						<Badge {...axisProp('badge', 'variant', variant)}>{variant}</Badge>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('badge', 'size')}
			<section class="box gap-md">
				<h3 id="sizes" class="page-heading-bs text-primary">Sizes</h3>
				<div class="row wrap gap-sm ycenter">
					{#each demoValues('badge', 'size') as size (size)}
						<Badge {...axisProp('badge', 'variant', 'primary')} {...axisProp('badge', 'size', size)}>
							{size}
						</Badge>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('badge', 'shape')}
			<section class="box gap-md">
				<h3 id="shapes" class="page-heading-bs text-primary">Shapes</h3>
				<div class="row wrap gap-sm ycenter">
					{#each demoValues('badge', 'shape') as shape (shape)}
						<Badge
							{...axisProp('badge', 'variant', 'outline')}
							{...axisProp('badge', 'size', 'h-md')}
							{...axisProp('badge', 'shape', shape)}
						>
							{shape}
						</Badge>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</ComponentDoc>
