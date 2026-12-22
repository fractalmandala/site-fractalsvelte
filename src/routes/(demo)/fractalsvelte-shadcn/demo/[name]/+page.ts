import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import { componentsFor } from '#lib/packages.js';
import type { EntryGenerator, PageLoad } from './$types';

const examples = import.meta.glob<{ default: Component }>(
	'/src/lib/vendor/fractalsvelte-shadcn/examples/*.svelte'
);

export const entries: EntryGenerator = () =>
	componentsFor('fractalsvelte-shadcn').flatMap((c) => (c.demo ? [{ name: c.demo }] : []));

export const load: PageLoad = async ({ params }) => {
	const loader = examples[`/src/lib/vendor/fractalsvelte-shadcn/examples/${params.name}.svelte`];
	if (!loader) error(404, 'No such example');
	return { example: (await loader()).default };
};
