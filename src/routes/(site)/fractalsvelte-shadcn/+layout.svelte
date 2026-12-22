<script lang="ts">
	import PackageLayout from '#lib/components/PackageLayout.svelte';
	import { navGroups } from '#lib/packages.js';

	let { children } = $props();
	const groups = navGroups('fractalsvelte-shadcn');
</script>

<PackageLayout title="fractalsvelte-shadcn" base="/fractalsvelte-shadcn" {groups}>
	{@render children()}
</PackageLayout>
