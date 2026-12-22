<script lang="ts">
	// The component parts' states and motion (adds no rules outside them), and the
	// package palette scoped to [data-negentropy] demo areas so the site keeps its own.
	import '@fractaldesign/negentropy-ui/fractalstyler.css';
	import '#lib/vendor/negentropy-ui/theme.scoped.css';
	import PackageLayout from '#lib/components/PackageLayout.svelte';
	import { navGroups } from '#lib/packages.js';

	let { children } = $props();
	const groups = navGroups('negentropy-ui');
</script>

<PackageLayout title="negentropy-ui" base="/negentropy-ui" {groups}>
	{@render children()}
</PackageLayout>
