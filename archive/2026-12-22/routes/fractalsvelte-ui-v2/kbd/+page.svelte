<script lang="ts">
	import { axisProp, demoValues, hasDemo, Kbd } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';
</script>

<ComponentDoc slug="kbd">
	<div class="box gap-lg">
		{#if hasDemo('kbd', 'usage')}
			<section class="box gap-md">
				<h3 id="usage-example" class="page-heading-bs text-primary">Shortcut pairing</h3>
				<div class="row gap-sm ycenter">
					<Kbd>⌘</Kbd>
					<Kbd>K</Kbd>
					<span class="text-body-sm text-secondary">Open command palette</span>
				</div>
			</section>
		{/if}

		{#if hasDemo('kbd', 'surface')}
			<section class="box gap-md">
				<h3 id="surfaces" class="page-heading-bs text-primary">Surfaces</h3>
				<div class="row wrap gap-sm ycenter">
					{#each demoValues('kbd', 'surface') as surface (surface)}
						<Kbd {...axisProp('kbd', 'surface', surface)}>{surface}</Kbd>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('kbd', 'size')}
			<section class="box gap-md">
				<h3 id="sizes" class="page-heading-bs text-primary">Sizes</h3>
				<div class="row wrap gap-sm ycenter">
					{#each demoValues('kbd', 'size') as size (size)}
						<Kbd {...axisProp('kbd', 'size', size)}>{size}</Kbd>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('kbd', 'shape')}
			<section class="box gap-md">
				<h3 id="shapes" class="page-heading-bs text-primary">Shapes</h3>
				<div class="row wrap gap-sm ycenter">
					{#each demoValues('kbd', 'shape') as shape (shape)}
						<Kbd {...axisProp('kbd', 'size', 'h-md')} {...axisProp('kbd', 'shape', shape)}>{shape}</Kbd>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</ComponentDoc>
