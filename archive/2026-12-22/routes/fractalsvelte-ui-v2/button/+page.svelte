<script lang="ts">
	import { axisProp, Button, demoValues, hasDemo } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';

	let clicks = $state(0);
</script>

<ComponentDoc slug="button">
	<div class="box gap-lg">
		{#if hasDemo('button', 'variant')}
			<section class="box gap-md">
				<h3 id="variants" class="page-heading-bs text-primary">Variants &amp; disabled</h3>
				<div class="box gap-sm">
					{#each demoValues('button', 'variant') as variant (variant)}
						<div class="row wrap gap-md ycenter">
							<span class="text-muted text-sm">{variant}</span>
							<Button
								{...axisProp('button', 'variant', variant)}
								{...axisProp('button', 'size', 'h-bs')}
								onclick={() => (clicks += 1)}
							>
								{variant}
							</Button>
							<Button
								{...axisProp('button', 'variant', variant)}
								{...axisProp('button', 'size', 'h-bs')}
								disabled
								aria-label={`${variant} disabled`}
							>
								disabled
							</Button>
						</div>
					{/each}
				</div>
				{#if clicks > 0}
					<p class="text-body-sm text-secondary" role="status" aria-live="polite">
						Clicked {clicks} {clicks === 1 ? 'time' : 'times'}.
					</p>
				{/if}
			</section>
		{/if}

		{#if hasDemo('button', 'size')}
			<section class="box gap-md">
				<h3 id="sizes" class="page-heading-bs text-primary">Sizes</h3>
				<div class="row wrap gap-md ycenter">
					{#each demoValues('button', 'size') as size (size)}
						<Button {...axisProp('button', 'variant', 'primary')} {...axisProp('button', 'size', size)}>
							{size}
						</Button>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('button', 'shape')}
			<section class="box gap-md">
				<h3 id="shapes" class="page-heading-bs text-primary">Shapes</h3>
				<div class="row wrap gap-md ycenter">
					{#each demoValues('button', 'shape') as shape (shape)}
						<Button
							{...axisProp('button', 'variant', 'outline')}
							{...axisProp('button', 'size', 'h-lg')}
							{...axisProp('button', 'shape', shape)}
						>
							{shape}
						</Button>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</ComponentDoc>
