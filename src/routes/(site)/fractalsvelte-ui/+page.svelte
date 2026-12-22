<script lang="ts">
	import PackageOverview from '#lib/components/PackageOverview.svelte';

	let { data } = $props();
</script>

<PackageOverview {data} />
