<script lang="ts">
	import SiteCodeBlock from '#lib/components/CodeBlock.svelte';

	let { code, lang = 'svelte' }: { code: string; lang?: string } = $props();
</script>

<SiteCodeBlock title={lang} {lang} {code} />
