<script lang="ts">
	import { axisProp, demoValues, hasDemo, Progress, Slider } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';

	let amount = $state(40);
</script>

<ComponentDoc slug="progress">
	<div class="box gap-lg">
		{#if hasDemo('progress', 'usage')}
			<section class="box gap-md">
				<h3 id="interactive" class="page-heading-bs text-primary">Interactive</h3>
				<div class="box gap-sm">
					<Progress value={amount} label="Bound progress" />
					<Slider bind:value={amount} label="Progress value" />
					<p class="text-body-sm text-secondary">Value: {amount}%</p>
				</div>
			</section>
		{/if}

		{#if hasDemo('progress', 'size')}
			<section class="box gap-md">
				<h3 id="sizes" class="page-heading-bs text-primary">Sizes</h3>
				<div class="box gap-md">
					{#each demoValues('progress', 'size') as size (size)}
						<div class="box gap-sm">
							<span class="text-muted text-xs">{size}</span>
							<Progress value={60} {...axisProp('progress', 'size', size)} label={`Progress size ${size}`} />
						</div>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('progress', 'shape')}
			<section class="box gap-md">
				<h3 id="shapes" class="page-heading-bs text-primary">Shapes</h3>
				<div class="box gap-md">
					{#each demoValues('progress', 'shape') as shape (shape)}
						<div class="box gap-sm">
							<span class="text-muted text-xs">{shape}</span>
							<Progress
								value={60}
								{...axisProp('progress', 'size', 'h-sm')}
								{...axisProp('progress', 'shape', shape)}
								label={`Progress shape ${shape}`}
							/>
						</div>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</ComponentDoc>
