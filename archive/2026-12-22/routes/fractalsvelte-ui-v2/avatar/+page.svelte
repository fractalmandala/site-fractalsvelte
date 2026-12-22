<script lang="ts">
	import { Avatar, axisProp, demoValues, hasDemo } from '@fractaldesign/fractalsvelte-ui';
	import ComponentDoc from '../ComponentDoc.svelte';

	const portrait =
		'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 fill=%22%23c7d2fe%22/%3E%3Ccircle cx=%2232%22 cy=%2224%22 r=%2212%22 fill=%22%236366f1%22/%3E%3Cpath d=%22M8 64c4-14 13-20 24-20s20 6 24 20%22 fill=%22%236366f1%22/%3E%3C/svg%3E';
</script>

<ComponentDoc slug="avatar">
	<div class="box gap-lg">
		{#if hasDemo('avatar', 'size')}
			<section class="box gap-md">
				<h3 id="sizes" class="page-heading-bs text-primary">Sizes</h3>
				<div class="row wrap gap-md ycenter">
					{#each demoValues('avatar', 'size') as size (size)}
						<Avatar fallback="AM" {...axisProp('avatar', 'size', size)} />
					{/each}
				</div>
			</section>
		{/if}

		<section class="box gap-md">
			<h3 id="image" class="page-heading-bs text-primary">Image</h3>
			<div class="row wrap gap-md ycenter">
				<Avatar src={portrait} alt="Jane Doe" fallback="JD" {...axisProp('avatar', 'size', 'h-lg')} />
				<span class="text-muted text-sm">Image with initials fallback</span>
			</div>
		</section>

		{#if hasDemo('avatar', 'shape')}
			<section class="box gap-md">
				<h3 id="shapes" class="page-heading-bs text-primary">Shapes</h3>
				<div class="row wrap gap-md ycenter">
					{#each demoValues('avatar', 'shape') as shape (shape)}
						<Avatar fallback="AM" {...axisProp('avatar', 'size', 'h-lg')} {...axisProp('avatar', 'shape', shape)} />
					{/each}
				</div>
			</section>
		{/if}
	</div>
</ComponentDoc>
