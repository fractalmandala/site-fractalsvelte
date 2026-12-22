<script lang="ts">
	let { data } = $props();

	let query = $state('');
	let file = $state('all');

	const files = $derived([...new Set(data.classes.map((c) => c.file))].sort());
	const results = $derived.by(() => {
		const q = query.trim().toLowerCase();
		return data.classes.filter(
			(c) =>
				(file === 'all' || c.file === file) &&
				(!q || `${c.name} ${c.property} ${c.description}`.toLowerCase().includes(q))
		);
	});
</script>

<section class="content-section narrow-full">
	<header class="page-header">
		<h1 class="page-title weight-600">Class registry</h1>
		<p class="page-desc text-secondary lh16">
			All {data.classes.length} classes in @fractaldesign/fractalstyler. Search by class name, declaration
			or description, or narrow to one stylesheet.
		</p>
	</header>
	<div class="box gap-lg">
		<div class="row wrap ycenter gap-md">
			<label class="field grow">
				<span class="sr-only">Search classes</span>
				<input
					class="input wfull"
					type="search"
					placeholder="Search, e.g. gap, radius, sidebar"
					bind:value={query}
				/>
			</label>
			<label class="row ycenter gap-sm text-sm text-secondary">
				Stylesheet
				<select class="select" bind:value={file}>
					<option value="all">all</option>
					{#each files as f (f)}
						<option value={f}>{f}</option>
					{/each}
				</select>
			</label>
		</div>
		<p class="text-sm text-muted" aria-live="polite">
			{results.length} of {data.classes.length} classes
		</p>
		<ul class="box gap-sm">
			{#each results as c (c.name + c.file + c.parent)}
				<li class="box gap-sm pad-md bg-surface radius-sm">
					<div class="row wrap ycenter gap-sm">
						<code class="text-primary weight-600">{c.name}</code>
						<span class="text-xs text-muted"
							>{c.file}{c.kind === 'class'
								? ''
								: ` · ${c.kind}${c.parent ? ` of ${c.parent}` : ''}`}</span
						>
					</div>
					<p class="text-sm text-secondary">{c.description}</p>
					<code class="text-xs text-muted">{c.property}</code>
				</li>
			{/each}
		</ul>
	</div>
</section>
