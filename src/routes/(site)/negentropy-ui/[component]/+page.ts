import type { Component } from 'svelte';
import { componentPage } from '#lib/component-page.js';
import { componentsFor } from '#lib/packages.js';
import type { EntryGenerator, PageLoad } from './$types';

// The package's own docs pages, copied by scripts/copy-docs.ts.
const pages = import.meta.glob<{ default: Component }>(
	'/src/lib/vendor/negentropy-ui/docs/pages/*.md'
);

export const entries: EntryGenerator = () =>
	componentsFor('negentropy-ui').map((c) => ({ component: c.slug }));

export const load: PageLoad = async ({ params }) => {
	const { seo, entry } = componentPage('negentropy-ui', params.component);
	const page = await pages[`/src/lib/vendor/${entry.page}`]();
	const toc = (entry.sections ?? []).map((s) => ({ depth: 1, id: s.id, text: s.title }));
	return { seo, entry, toc, component: page.default };
};
