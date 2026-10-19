<script lang="ts">
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';

	type Props<T> = {
		items: T[];
		// fixed row height in px (tile height)
		rowHeight?: number;
		// gap between rows AND columns in px
		gap?: number;
		// minimum column width in px (grid auto-fill)
		minColWidth?: number;
		// viewport height for scroll container
		height?: string;
		// extra rows above/below viewport
		overscan?: number;
		// optional aria-label for the scroll region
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
		height = '62vh',
		overscan = 5,
		ariaLabel,
		item: itemSnippet,
		empty
	}: Props<any> = $props();

	let containerEl = $state<HTMLDivElement | null>(null);
	let scrollTop = $state(0);
	let containerWidth = $state(0);
	let containerHeight = $state(0);

	// track viewport size
	let scrollRaf: number | null = null;
	function onScroll() {
		if (!containerEl) return;
		if (scrollRaf !== null) return;
		scrollRaf = requestAnimationFrame(() => {
			scrollRaf = null;
			if (containerEl) scrollTop = containerEl.scrollTop;
		});
	}

	// columns from container width
	const columns = $derived.by(() => {
		if (containerWidth <= 0) return 1;
		// (w + gap) / (col + gap) -> floor
		const cols = Math.floor((containerWidth + gap) / (minColWidth + gap));
		return Math.max(1, cols);
	});

	const rowCount = $derived(items.length === 0 ? 0 : Math.ceil(items.length / columns));
	const stride = $derived(rowHeight + gap);
	const totalHeight = $derived(rowCount === 0 ? 0 : rowCount * rowHeight + (rowCount - 1) * gap);

	const startRow = $derived(
		Math.max(0, Math.floor(scrollTop / stride) - overscan)
	);
	const endRow = $derived(
		Math.min(rowCount, Math.ceil((scrollTop + containerHeight) / stride) + overscan)
	);

	// visible row indices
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

	onMount(() => {
		if (!containerEl) return;
		const el = containerEl;
		// initial measures
		containerWidth = el.clientWidth;
		containerHeight = el.clientHeight;

		const ro = new ResizeObserver((entries) => {
			for (const e of entries) {
				if (e.target === el) {
					containerWidth = el.clientWidth;
					containerHeight = el.clientHeight;
				}
			}
		});
		ro.observe(el);

		el.addEventListener('scroll', onScroll, { passive: true });

		return () => {
			ro.disconnect();
			el.removeEventListener('scroll', onScroll);
			if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
		};
	});

	// reset scroll when items identity changes (search / family switch) — always reset to top
	$effect(() => {
		void items;
		if (containerEl) {
			containerEl.scrollTop = 0;
			scrollTop = 0;
		}
	});

	// also reset on columns change that would leave scroll offset invalid
	$effect(() => {
		void columns;
		// if totalHeight shrinks below current scrollTop, clamp
		if (containerEl && scrollTop > totalHeight - containerHeight) {
			const clamped = Math.max(0, totalHeight - containerHeight);
			containerEl.scrollTop = clamped;
			scrollTop = clamped;
		}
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
		style="height:{height};"
		role="region"
		aria-label={ariaLabel}
		aria-live="polite"
	>
		<div class="vg-spacer" style="min-height:{totalHeight}px;">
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
		overflow-y: auto;
		overflow-x: hidden;
		position: relative;
		border-radius: var(--radius-sm);
		background: var(--bg-sunken);
		padding: var(--space-bs);
		/* prevent scroll chaining to page */
		overscroll-behavior: contain;
		-webkit-overflow-scrolling: touch;
		scrollbar-gutter: stable;
		scrollbar-width: thin;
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
	/* custom thin scrollbar */
	.vg-viewport::-webkit-scrollbar {
		width: 6px;
	}
	.vg-viewport::-webkit-scrollbar-thumb {
		background: var(--border-strong);
		border-radius: 9999px;
	}
	.vg-viewport::-webkit-scrollbar-track {
		background: transparent;
	}
</style>
