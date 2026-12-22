<script lang="ts">
	import '#lib/styles/index.sass';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';

	let { children } = $props();
</script>

<div class="app-shell">
	<SiteHeader />
	<main class="app-main">
		{@render children()}
	</main>
	<SiteFooter />
</div>
