<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="flex min-h-svh w-full items-center justify-center p-6">
	<data.example />
</div>
