<script lang="ts">
	import { onDestroy } from 'svelte';
	import { Icon } from '@fractaldesign/icons';
	import { luCheck, luCopy } from '@fractaldesign/icons/lucide';

	let { text, label = 'Copy' }: { text: string; label?: string } = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		try {
			await navigator.clipboard?.writeText(text);
		} catch {
			return;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 1600);
	}

	onDestroy(() => clearTimeout(timer));
</script>

<button
	type="button"
	class="bare px-xs text-secondary"
	aria-label={copied ? 'Copied' : label}
	title={copied ? 'Copied' : label}
	onclick={copy}
>
	<Icon icon={copied ? luCheck : luCopy} size={14} />
</button>
<span class="sr-only" role="status">{copied ? 'Copied to clipboard' : ''}</span>
