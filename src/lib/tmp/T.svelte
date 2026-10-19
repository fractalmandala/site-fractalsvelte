<script lang="ts">
	let { toasts = $bindable([]) }: { toasts?: { id: string }[] } = $props();
</script>

<div>
	{#each toasts as t (t.id)}
		<span>{t.id}</span>
	{/each}
</div>
