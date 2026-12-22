<script lang="ts" module>
	export type PropRow = { name: string; type: string; default?: string; description: string };
</script>

<script lang="ts">
	let { rows, caption }: { rows: PropRow[]; caption?: string } = $props();
</script>

<div class="scroll-x border radius-sm">
	<table class="wfull ta-l text-sm">
		{#if caption}
			<caption class="pad-sm bb ta-l text-xs text-muted font-mono bg-panel">{caption}</caption>
		{/if}
		<thead class="bg-panel">
			<tr>
				<th class="pad-sm bb text-xs text-muted tt-u weight-600 ta-l">Prop</th>
				<th class="pad-sm bb text-xs text-muted tt-u weight-600 ta-l">Type</th>
				<th class="pad-sm bb text-xs text-muted tt-u weight-600 ta-l">Default</th>
				<th class="pad-sm bb text-xs text-muted tt-u weight-600 ta-l">Description</th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.name)}
				<tr>
					<td class="pad-sm bb font-mono text-theme">{row.name}</td>
					<td class="pad-sm bb font-mono text-xs text-secondary">{row.type}</td>
					<td class="pad-sm bb font-mono text-xs text-muted">{row.default ?? '—'}</td>
					<td class="pad-sm bb text-secondary">{row.description}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
