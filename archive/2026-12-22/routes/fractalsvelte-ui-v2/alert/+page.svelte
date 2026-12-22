<script lang="ts">
	import { Alert, axisProp, demoValues, hasDemo } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';
</script>

<ComponentDoc slug="alert">
	<div class="box gap-lg">
		{#if hasDemo('alert', 'tone')}
			<section class="box gap-md">
				<h3 id="tones" class="page-heading-bs text-primary">Tones</h3>
				<div class="box gap-sm">
					{#each demoValues('alert', 'tone') as tone (tone)}
						<Alert {...axisProp('alert', 'tone', tone)} title={tone}>
							This is a {tone} alert message.
						</Alert>
					{/each}
				</div>
			</section>
		{/if}

		{#if hasDemo('alert', 'shape')}
			<section class="box gap-md">
				<h3 id="shapes" class="page-heading-bs text-primary">Shapes</h3>
				<div class="box gap-sm">
					{#each demoValues('alert', 'shape') as shape (shape)}
						<Alert {...axisProp('alert', 'tone', 'info')} {...axisProp('alert', 'shape', shape)} title={shape}>
							Alert with {shape} shape.
						</Alert>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</ComponentDoc>
