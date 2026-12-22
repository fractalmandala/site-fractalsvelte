import { itemList, softwareId, type Seo } from '#lib/seo.js';
import { projects } from '#lib/site.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	const seo: Seo = {
		title: 'fractalsvelte — Svelte 5 styling, components and icons',
		description: `Docs for five open-source Svelte 5 packages: the fractalstyler styling system, fractalsvelte-ui, fractalsvelte-shadcn, fractalicons and negentropy-ui.`,
		path: '/',
		imageAlt: 'fractalsvelte: Svelte 5 and SvelteKit packages',
		jsonLd: [
			{
				...itemList(projects.map((p) => ({ name: p.slug, path: `/${p.slug}` }))),
				name: 'fractalsvelte packages'
			},
			...projects.map((p) => ({
				'@type': 'SoftwareSourceCode',
				'@id': softwareId(`/${p.slug}`)
			}))
		]
	};

	return {
		seo,
		// One representative snippet per project, highlighted at build time.
		starters: projects.map((p) => ({
			slug: p.slug
		}))
	};
};
