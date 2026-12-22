<script lang="ts">
	import { axisProp, demoValues, hasDemo, Spinner } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';
</script>

<ComponentDoc slug="spinner">
	{#if hasDemo('spinner', 'size')}
		<section class="box gap-md">
			<h3 id="sizes" class="page-heading-bs text-primary">Sizes</h3>
			<div class="row wrap gap-lg ycenter">
				{#each demoValues('spinner', 'size') as size (size)}
					<div class="row ycenter gap-sm">
						<Spinner {...axisProp('spinner', 'size', size)} label={`Loading (${size})`} />
						<span class="text-muted text-sm">{size}</span>
					</div>
				{/each}
			</div>
		</section>
	{/if}
</ComponentDoc>
