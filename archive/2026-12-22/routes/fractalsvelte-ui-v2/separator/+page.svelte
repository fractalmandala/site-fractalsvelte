<script lang="ts">
	import { axisProp, demoValues, hasDemo, Separator } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';
</script>

<ComponentDoc slug="separator">
	{#if hasDemo('separator', 'orientation')}
		<section class="box gap-lg">
			<h3 id="orientations" class="page-heading-bs text-primary">Orientations</h3>
			{#each demoValues('separator', 'orientation') as orientation (orientation)}
				{#if orientation === 'horizontal'}
					<div class="box gap-sm">
						<span class="text-muted text-sm">horizontal</span>
						<p class="text-body-sm">Above</p>
						<Separator {...axisProp('separator', 'orientation', 'horizontal')} />
						<p class="text-body-sm">Below</p>
					</div>
				{:else}
					<div class="box gap-sm">
						<span class="text-muted text-sm">vertical</span>
						<div class="row gap-md ycenter h-bs">
							<span class="text-body-sm">Left</span>
							<Separator {...axisProp('separator', 'orientation', 'vertical')} />
							<span class="text-body-sm">Right</span>
						</div>
					</div>
				{/if}
			{/each}
		</section>
	{/if}
</ComponentDoc>
