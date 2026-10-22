<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props<T> = {
		items: T[];
		// fixed row height in px (tile height)
		rowHeight?: number;
		// gap between rows AND columns in px
		gap?: number;
		// minimum column width in px (grid auto-fill)
		minColWidth?: number;
		// extra rows above/below viewport
		overscan?: number;
		// optional aria-label for the grid region
		ariaLabel?: string;
		// snippet: ({@render item(item, index)})
		item: Snippet<[T, number]>;
		// optional empty snippet
		empty?: Snippet;
	};

	let {
		items,
		rowHeight = 120,
		gap = 16,
		minColWidth = 120,
		overscan = 5,
		ariaLabel,
		item: itemSnippet,
		empty
	}: Props<any> = $props();

	let containerEl = $state<HTMLDivElement | null>(null);
	let containerWidth = $state(0);
	let viewportHeight = $state(0);
	// how far the grid's top edge sits above the top of the window (0 once scrolled past it)
	let offset = $state(0);

	let scrollRaf: number | null = null;
	function measure() {
		if (!containerEl) return;
		const rect = containerEl.getBoundingClientRect();
		containerWidth = containerEl.clientWidth;
		viewportHeight = window.innerHeight;
		offset = Math.max(0, -rect.top);
	}
	function onScroll() {
		if (scrollRaf !== null) return;
		scrollRaf = requestAnimationFrame(() => {
			scrollRaf = null;
			measure();
		});
	}

	const columns = $derived.by(() => {
		if (containerWidth <= 0) return 1;
		// (w + gap) / (col + gap) -> floor
		const cols = Math.floor((containerWidth + gap) / (minColWidth + gap));
		return Math.max(1, cols);
	});

	const rowCount = $derived(items.length === 0 ? 0 : Math.ceil(items.length / columns));
	const stride = $derived(rowHeight + gap);
	const totalHeight = $derived(rowCount === 0 ? 0 : rowCount * rowHeight + (rowCount - 1) * gap);

	const startRow = $derived(Math.max(0, Math.floor(offset / stride) - overscan));
	const endRow = $derived(
		Math.min(rowCount, Math.ceil((offset + viewportHeight) / stride) + overscan)
	);

	const visibleRows = $derived.by(() => {
		const rows: number[] = [];
		for (let i = startRow; i < endRow; i++) rows.push(i);
		return rows;
	});

	function getRowItems(row: number): { item: any; index: number }[] {
		const start = row * columns;
		const end = Math.min(start + columns, items.length);
		const out: { item: any; index: number }[] = [];
		for (let i = start; i < end; i++) out.push({ item: items[i], index: i });
		return out;
	}

	// the grid element only exists once items load, so observe whenever it appears
	$effect(() => {
		const el = containerEl;
		if (!el) return;
		const ro = new ResizeObserver(measure);
		ro.observe(el);
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		measure();
		return () => {
			ro.disconnect();
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
			scrollRaf = null;
		};
	});

	// items or columns changed: the grid's own top edge hasn't moved, but its height has
	$effect(() => {
		void items;
		void columns;
		measure();
	});
</script>

{#if items.length === 0}
	{#if empty}
		{@render empty()}
	{:else}
		<p>No items.</p>
	{/if}
{:else}
	<div
		bind:this={containerEl}
		class="vg-viewport"
		role="region"
		aria-label={ariaLabel}
		aria-live="polite"
	>
		<div class="vg-spacer" style="height:{totalHeight}px;">
			{#each visibleRows as row (row)}
				{@const top = row * stride}
				{@const rowItems = getRowItems(row)}
				<div
					class="vg-row"
					style="--vg-cols:{columns}; transform: translateY({top}px); height:{rowHeight}px; gap:{gap}px;"
				>
					{#each rowItems as { item, index } (index)}
						<div class="vg-cell">
							{@render itemSnippet(item, index)}
						</div>
					{/each}
					{#if rowItems.length < columns}
						<!-- fill remaining columns with inert spacers to keep grid alignment without extra DOM for items -->
						{#each Array(columns - rowItems.length) as _, k (k)}
							<div class="vg-cell vg-cell--empty" aria-hidden="true"></div>
						{/each}
					{/if}
				</div>
			{/each}
		</div>
	</div>
{/if}

<style>
	.vg-viewport {
		position: relative;
		border-radius: var(--radius-sm);
	}
	.vg-spacer {
		position: relative;
		width: 100%;
	}
	.vg-row {
		position: absolute;
		left: 0;
		right: 0;
		display: grid;
		/* columns are injected dynamically: we set grid-template-columns per row to match computed columns */
		grid-template-columns: repeat(var(--vg-cols, 1), 1fr);
		align-items: stretch;
		will-change: transform;
	}
	.vg-cell {
		min-width: 0;
		height: 100%;
		display: flex;
	}
	.vg-cell--empty {
		pointer-events: none;
	}
</style>
