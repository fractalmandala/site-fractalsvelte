import registry from '@fractaldesign/fractalstyler/registry.json';
import { softwareId, techArticle, type Seo } from '#lib/seo.js';
import type { PageServerLoad } from './$types';

type Entry = {
	class: string;
	kind: string;
	parent: string | null;
	file: string;
	property: string;
	description: string;
};

export const load: PageServerLoad = () => {
	const classes = (registry as Entry[]).map((c) => ({
		name: c.class,
		kind: c.kind,
		parent: c.parent,
		file: c.file.replace(/\.css$/, ''),
		property: c.property,
		description: c.description
	}));
	const path = '/fractalstyler/classes';
	const seo: Seo = {
		title: 'fractalstyler class registry — search all classes',
		description: `Search all ${classes.length} fractalstyler classes by name, stylesheet, declaration or description.`,
		path,
		imageAlt: 'The fractalstyler class registry',
		type: 'article',
		breadcrumbs: [
			{ name: 'fractalsvelte', path: '/' },
			{ name: 'fractalstyler', path: '/fractalstyler' },
			{ name: 'Class registry', path }
		]
	};
	seo.jsonLd = [techArticle(seo, softwareId('/fractalstyler'))];
	return { seo, classes };
};
