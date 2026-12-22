<script lang="ts">
	import T from '#lib/tmp/T.svelte';
	let activeToasts = $state<{ id: string }[]>([]);
</script>

<T bind:toasts={activeToasts} />
