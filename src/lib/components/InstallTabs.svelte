<script lang="ts">
	// Package-manager picker that drives a single install snippet rendered through
	// @fractaldesign/pop-svelte's <Code>. The tabs stay here so the picker UX is
	// unchanged; the rendered panel matches every other code panel on the site.
	import { onMount } from 'svelte';
	import { Code } from '@fractaldesign/pop-svelte';
	import CopyButton from './CopyButton.svelte';
	import { preferences } from '#lib/preferences.svelte.js';
	import { installCommand, managers } from '#lib/site.js';

	let {
		lines,
		class: className = ''
	}: { lines: { names: string[]; dev: boolean }[]; class?: string } = $props();

	const commands = $derived(lines.map((l) => installCommand(preferences.manager, l.names, l.dev)));
	const code = $derived(commands.join('\n'));

	onMount(() => preferences.hydrate());
</script>

<figure class="box border radius-sm bg-sunken minw0 {className}">
	<figcaption class="row ycenter xbetween gap-sm pl-xs pr-xs py-xs bb">
		<div class="row ycenter gap-xs" role="group" aria-label="Package manager">
			{#each managers as manager (manager)}
				<button
					type="button"
					data-variant={preferences.manager === manager ? 'secondary' : 'ghost'}
					data-size="md"
					data-shape="modern"
					class={preferences.manager === manager ? 'text-primary' : 'text-muted'}
					aria-pressed={preferences.manager === manager}
					onclick={() => preferences.setManager(manager)}
				>
					{manager}
				</button>
			{/each}
		</div>
		<CopyButton text={code} label="Copy install command" />
	</figcaption>
	<Code {code} lang="sh" padding="var(--space-sm)" fontSize="var(--text-md)" />
</figure>