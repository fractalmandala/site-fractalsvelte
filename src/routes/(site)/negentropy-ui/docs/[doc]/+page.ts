import type { Component } from 'svelte';
import { guideEntries, guidePage } from '#lib/guide-page.js';
import type { EntryGenerator, PageLoad } from './$types';

// negentropy-ui's guides are Svelte pages with live demos; render the copied page
// itself rather than its text-only markdown copy.
const pages = import.meta.glob<{ default: Component }>(
	'/src/lib/vendor/negentropy-ui/docs/guides/*.md'
);

export const entries: EntryGenerator = () => guideEntries('negentropy-ui');

export const load: PageLoad = async ({ params }) => {
	const data = await guidePage('negentropy-ui', params.doc);
	const page = pages[`/src/lib/vendor/negentropy-ui/docs/guides/${params.doc}.md`];
	return page ? { ...data, component: (await page()).default } : data;
};
