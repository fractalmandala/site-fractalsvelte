<script lang="ts">
	import BezierEditor from './BezierEditor.svelte';
	import { bezierCss, DEFAULT_BEZIER, matchPreset, type Bezier } from './easings.js';

	let { value = $bindable<string | null>(null) }: { value?: string | null } = $props();

	let bezier = $state<Bezier>([...DEFAULT_BEZIER]);

	const label = $derived(matchPreset(bezier)?.label ?? 'custom');
	const css = $derived(bezierCss(bezier));

	// Push resolved easing up whenever curve changes
	$effect(() => {
		// read bezier to establish dependency
		void bezier;
		value = bezierCss(bezier);
	});

	function clearEasing() {
		value = null;
	}

	function useCustom() {
		value = bezierCss(bezier);
	}
</script>

<div class="box gap-bs">
	<div class="row ycenter xbetween gap-bs">
		<span class="text-sm text-secondary">Easing</span>
		<span class="text-xs text-muted mono">{label}</span>
	</div>
	<BezierEditor bind:value={bezier} onchange={useCustom} />
	<div class="box gap-sm">
		<span class="text-xs text-muted mono" style="word-break: break-all">{css}</span>
		<div class="row gap-sm">
			<button type="button" class="btn" data-variant="outline" data-size="sm" onclick={useCustom}
				>Use bezier</button
			>
			<button type="button" class="btn" data-variant="ghost" data-size="sm" onclick={clearEasing}
				>Default</button
			>
		</div>
		{#if value !== null}
			<span class="text-xs text-secondary">Applied: <span class="mono">{value}</span></span>
		{:else}
			<span class="text-xs text-muted">Using template default</span>
		{/if}
	</div>
</div>
