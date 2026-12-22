<script lang="ts">
	import { Provider } from '@fractaldesign/fractalsvelte-ui/provider';
	import PackageLayout from '#lib/components/PackageLayout.svelte';
	import { navGroups } from '#lib/packages.js';

	let { children } = $props();
	const groups = navGroups('fractalsvelte-ui');
</script>

<Provider.Root>
	<PackageLayout title="fractalsvelte-ui" base="/fractalsvelte-ui" {groups}>
		{@render children()}
	</PackageLayout>
</Provider.Root>
