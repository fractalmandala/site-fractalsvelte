<script lang="ts">
	import type { Snippet } from 'svelte';

	let { id, title, children }: { id: string; title: string; children: Snippet } = $props();
</script>

<section {id} class="box gap-md pt-xl">
	<h2 class="page-heading-lg"><a href="#{id}" class="link-plain">{title}</a></h2>
	<div class="box gap-md">
		{@render children()}
	</div>
</section>
