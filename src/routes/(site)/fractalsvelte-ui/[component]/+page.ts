import type { Component } from 'svelte';
import { componentPage } from '#lib/component-page.js';
import { componentsFor } from '#lib/packages.js';
import type { EntryGenerator, PageLoad } from './$types';

// The package's own workbench pages (demos + API + notes), copied by scripts/copy-docs.ts.
const pages = import.meta.glob<{ default: Component }>(
	'/src/lib/vendor/fractalsvelte-ui/pages/*.svelte'
);
const raw = import.meta.glob<string>('/src/lib/vendor/fractalsvelte-ui/docs/*/*.md', {
	query: '?raw',
	import: 'default'
});

export const entries: EntryGenerator = () =>
	componentsFor('fractalsvelte-ui').map((c) => ({ component: c.slug }));

export const load: PageLoad = async ({ params }) => {
	const { seo, entry } = componentPage('fractalsvelte-ui', params.component);
	if (entry.page) {
		const page = await pages[`/src/lib/vendor/${entry.page}`]();
		return { seo, entry, component: page.default, api: '', comments: '' };
	}
	// No workbench page (Provider): show its API and notes on their own.
	const doc = (file: string) =>
		raw[`/src/lib/vendor/fractalsvelte-ui/docs/${entry.slug}/${file}`]();
	return {
		seo,
		entry,
		component: null,
		api: await doc('api.md'),
		comments: await doc('comments.md')
	};
};
