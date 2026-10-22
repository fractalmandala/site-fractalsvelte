<script lang="ts">

	import { page } from '$app/state';
	import MDLogo from '#lib/icons/md-logo.svelte';
	import CopyButton from '#lib/icons/copy.svelte';
	import Agent from '#lib/icons/bot.svelte';
	import { ToastStack, type ToastItem } from '@fractaldesign/fractalsvelte-ui';
	
	let toasts = $state<ToastItem[]>([]);

	function notify(message: string) {
		toasts = [...toasts, { id: crypto.randomUUID(), intent: 'success', message, duration: 4000 }];
	}

	async function copyPage() {
		const data = page.data as { title?: string; description?: string };
		const source = await fetch(`/icons-animated/docs/${page.params.doc}.md`).then((r) => r.text());
		const body = source.replace(/^---\n[\s\S]*?\n---\n/, '').trimStart();
		await navigator.clipboard.writeText(`# ${data.title}\n\n${data.description}\n\n${body}`);
		notify('Page copied as Markdown.');
	}

	async function sharePrompt() {
		const prompt = `I’m looking at this Fractalsvelte documentation: ${page.url.href}.
Help me understand how to use it. Be ready to explain concepts, give examples, show how to customize it, or help debug based on it.`;
		await navigator.clipboard.writeText(prompt);
		notify('Prompt copied! Open your Agent app and paste prompt.');
	}

</script>

		<div class="nav-section mt-lg bt pt-bs">
			<a
				class="btn row gap-xs ycenter text-secondary"
				data-variant="ghost"
				data-size="sm"
				href="/icons-animated/docs/{page.params.doc}.md"
				target="_blank"
				rel="noopener"
			>
				<MDLogo />
				View as Markdown
			</a>
			<button
				class="button row gap-xs ycenter xleft text-secondary mt-sm"
				data-variant="ghost"
				data-size="sm"
				onclick={copyPage}
			>
				<CopyButton />
				Copy this Page
			</button>
			<button
				class="button row gap-xs ycenter xleft text-secondary mt-sm"
				data-variant="ghost"
				data-size="sm"
				onclick={sharePrompt}
			>
				<Agent />
				Share with Agent
			</button>
		</div>