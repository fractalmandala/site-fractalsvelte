import { error } from '@sveltejs/kit';
import { componentPage } from '#lib/component-page.js';
import { loadComponentDoc } from '#lib/content.js';
import { componentsFor } from '#lib/packages.js';
import type { EntryGenerator, PageLoad } from './$types';

const sources = import.meta.glob<string>('/src/lib/vendor/fractalsvelte-shadcn/examples/*.svelte', {
	query: '?raw',
	import: 'default'
});

export const entries: EntryGenerator = () =>
	componentsFor('fractalsvelte-shadcn').map((c) => ({ component: c.slug }));

export const load: PageLoad = async ({ params }) => {
	const { seo, entry } = componentPage('fractalsvelte-shadcn', params.component);
	const doc = await loadComponentDoc('fractalsvelte-shadcn', entry.slug);
	if (!doc) error(500, `No copied doc for ${entry.slug} — run pnpm docs:copy`);
	const demoSource = entry.demo
		? await sources[`/src/lib/vendor/fractalsvelte-shadcn/examples/${entry.demo}.svelte`]()
		: '';
	return { seo, entry, toc: doc.meta.toc, component: doc.component, demoSource };
};
