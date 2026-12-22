<script lang="ts">
	import { axisProp, demoValues, hasDemo, Skeleton } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';
</script>

<ComponentDoc slug="skeleton">
	<div class="box gap-lg">
		{#if hasDemo('skeleton', 'size')}
			<section class="box gap-md">
				<h3 id="sizes" class="page-heading-bs text-primary">Sizes</h3>
				<div class="box gap-md">
					{#each demoValues('skeleton', 'size') as size (size)}
						<div class="box gap-sm">
							<span class="text-muted text-xs">{size}</span>
							<Skeleton {...axisProp('skeleton', 'size', size)} />
						</div>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('skeleton', 'shape')}
			<section class="box gap-md">
				<h3 id="shapes" class="page-heading-bs text-primary">Shapes</h3>
				<div class="box gap-md">
					{#each demoValues('skeleton', 'shape') as shape (shape)}
						<div class="box gap-sm">
							<span class="text-muted text-xs">{shape}</span>
							<Skeleton {...axisProp('skeleton', 'size', 'h-md')} {...axisProp('skeleton', 'shape', shape)} />
						</div>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</ComponentDoc>
