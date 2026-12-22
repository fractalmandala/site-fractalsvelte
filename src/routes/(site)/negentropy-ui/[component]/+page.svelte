<script lang="ts">
	let { data } = $props();
</script>

<section class="content-section narrow-full">
	<header class="page-header">
		<h1 class="page-title weight-600">{data.entry.title}</h1>
		<p class="page-desc text-secondary lh16">{data.entry.description}</p>
		<p class="text-sm text-muted">{data.entry.category} · {data.entry.status}</p>
	</header>
	<article class="box gap-2xl">
		<data.component />
	</article>
</section>
