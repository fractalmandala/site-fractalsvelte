<script lang="ts">
	import { axisProp, demoValues, hasDemo, Meter } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';
</script>

<ComponentDoc slug="meter">
	<div class="box gap-lg">
		{#if hasDemo('meter', 'usage')}
			<section class="box gap-md">
				<h3 id="thresholds" class="page-heading-bs text-primary">Thresholds</h3>
				<div class="box gap-md">
					<div class="box gap-sm">
						<Meter label="Storage used" value={30} low={25} high={80} optimum={20} />
						<p class="text-body-sm text-secondary">
							Storage used: 30 of 100 GB · low 25 · high 80 · optimum 20
						</p>
					</div>
					<div class="box gap-sm">
						<Meter label="Battery" value={85} low={20} high={80} optimum={100} />
						<p class="text-body-sm text-secondary">
							Battery: 85% · low 20 · high 80 · optimum 100
						</p>
					</div>
				</div>
			</section>
		{/if}

		{#if hasDemo('meter', 'size')}
			<section class="box gap-md">
				<h3 id="sizes" class="page-heading-bs text-primary">Sizes</h3>
				<div class="box gap-md">
					{#each demoValues('meter', 'size') as size (size)}
						<div class="box gap-sm">
							<span class="text-muted text-xs">{size}</span>
							<Meter label={`Meter size ${size}`} value={65} {...axisProp('meter', 'size', size)} />
						</div>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('meter', 'shape')}
			<section class="box gap-md">
				<h3 id="shapes" class="page-heading-bs text-primary">Shapes</h3>
				<div class="box gap-md">
					{#each demoValues('meter', 'shape') as shape (shape)}
						<div class="box gap-sm">
							<span class="text-muted text-xs">{shape}</span>
							<Meter
								label={`Meter shape ${shape}`}
								value={65}
								{...axisProp('meter', 'size', 'h-sm')}
								{...axisProp('meter', 'shape', shape)}
							/>
						</div>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</ComponentDoc>
