<script lang="ts">
	import { axisProp, Button, Card, demoValues, hasDemo } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';
</script>

<ComponentDoc slug="card">
	<div class="box gap-lg">
		{#if hasDemo('card', 'surface')}
			<section class="box gap-md">
				<h3 id="surfaces" class="page-heading-bs text-primary">Surfaces</h3>
				<div class="grid-2 gap-bs">
					{#each demoValues('card', 'surface') as surface (surface)}
						<Card
							{...axisProp('card', 'surface', surface)}
						>
							<p class="card-title">{surface}</p>
							<p class="card-desc text-secondary">Card using the {surface} surface.</p>
							{#snippet footer()}
								<Button
									{...axisProp('button', 'variant', 'outline')}
									{...axisProp('button', 'size', 'h-md')}
									aria-label={`Open ${surface} card`}
								>
									Open
								</Button>
							{/snippet}
						</Card>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('card', 'shape')}
			<section class="box gap-md">
				<h3 id="shapes" class="page-heading-bs text-primary">Shapes</h3>
				<div class="grid-2 gap-bs">
					{#each demoValues('card', 'shape') as shape (shape)}
						<Card
							{...axisProp('card', 'surface', 'elevated')}
							{...axisProp('card', 'shape', shape)}
						>
							<p class="card-title">{shape}</p>
							<p class="card-desc text-secondary">Shape: {shape}</p>
						</Card>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</ComponentDoc>
