<script lang="ts">
	import PackageLayout from '#lib/components/PackageLayout.svelte';
	import { navGroups } from '#lib/packages.js';

	let { children } = $props();
	const groups = navGroups('fractalicons', [
		{
			id: 'browse',
			label: 'Browse',
			links: [
				{ name: 'Icons', slug: 'icons' },
				{ name: 'Animated icons', slug: 'animated' }
			]
		}
	]);
</script>

<PackageLayout title="fractalicons" base="/fractalicons" {groups}>
	{@render children()}
</PackageLayout>
