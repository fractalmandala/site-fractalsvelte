<script lang="ts">
	import PackageLayout from '#lib/components/PackageLayout.svelte';
	import { navGroups } from '#lib/packages.js';

	let { children } = $props();
	const groups = navGroups('fractalstyler', [
		{
			id: 'reference',
			label: 'Reference',
			links: [{ name: 'Class registry search', slug: 'classes' }]
		}
	]);
</script>

<PackageLayout title="fractalstyler" base="/fractalstyler" {groups}>
	{@render children()}
</PackageLayout>
