<script lang="ts">
	import type { Snippet } from 'svelte';
	let { children }: { children?: Snippet } = $props();
</script>


<code class="bg-panel border text-md px-xs">{@render children?.()}</code>
