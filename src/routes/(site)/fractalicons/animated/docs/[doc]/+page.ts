import { error } from '@sveltejs/kit';
import { animatedDocs, findAnimatedDoc } from '#lib/docs/icons-animated-docs.js';
import { clamp, fitTitle, softwareId, techArticle, type Seo } from '#lib/seo.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => animatedDocs.map((d) => ({ doc: d.slug }));

export const load: PageLoad = ({ params }) => {
	const doc = findAnimatedDoc(params.doc);
	if (!doc) error(404, 'No such doc');

	const index = animatedDocs.indexOf(doc);
	const neighbour = (i: number) => (animatedDocs[i] ? { slug: animatedDocs[i].slug, title: animatedDocs[i].title } : null);

	const path = `/fractalicons/animated/docs/${doc.slug}`;
	const seo: Seo = {
		title: fitTitle(`${doc.title} — animated icons docs`, `${doc.title} — animated icons`),
		description: clamp(doc.description || `${doc.title}, from the animated icons documentation.`),
		path,
		imageAlt: `${doc.title}, from the animated icons documentation`,
		type: 'article',
		breadcrumbs: [
			{ name: 'fractalsvelte', path: '/' },
			{ name: 'Animated icons', path: '/fractalicons/animated' },
			{ name: doc.title, path }
		]
	};
	seo.jsonLd = [techArticle(seo, softwareId('/fractalicons/animated'))];

	return {
		seo,
		toc: doc.toc,
		title: doc.title,
		description: doc.description,
		component: doc.component,
		previous: index > 0 ? neighbour(index - 1) : null,
		next: neighbour(index + 1)
	};
};
