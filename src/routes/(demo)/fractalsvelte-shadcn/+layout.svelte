<script lang="ts">
	// Only the package's own stylesheet: its base layer and tokens restyle every
	// element, so its examples render here, in an iframe, and never in the site shell.
	import '@fractaldesign/fractalsvelte-shadcn/styles';
	import { onMount } from 'svelte';

	let { children } = $props();

	// The package reads dark mode from a .dark class; the site's mode script sets data-mode.
	onMount(() => {
		const html = document.documentElement;
		html.classList.toggle('dark', html.dataset.mode === 'dark');
	});
</script>

{@render children()}
