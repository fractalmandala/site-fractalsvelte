// Load data for /<package>/docs/<slug>: one copied guide from src/content/docs.
import { error } from '@sveltejs/kit';
import { loadGuide } from './content.js';
import { clamp, fitTitle, softwareId, techArticle, type Seo } from './seo.js';
import { findProject, guides } from './site.js';

export const guideEntries = (pkg: string) => (guides[pkg] ?? []).map((g) => ({ doc: g.slug }));

export async function guidePage(pkg: string, slug: string) {
	const list = guides[pkg] ?? [];
	const index = list.findIndex((g) => g.slug === slug);
	const project = findProject(pkg);
	const doc = index >= 0 ? await loadGuide(pkg, slug) : undefined;
	if (!project || !doc) error(404, 'No such guide');
	const guide = list[index];

	const path = `/${pkg}/docs/${slug}`;
	const seo: Seo = {
		title: fitTitle(
			`${guide.title} — ${project.name} docs`,
			`${guide.title} — ${project.name}`,
			guide.title
		),
		description: clamp(guide.description || `${guide.title}, from the ${project.name} docs.`),
		path,
		imageAlt: `${guide.title}, from the ${project.name} documentation`,
		type: 'article',
		breadcrumbs: [
			{ name: 'fractalsvelte', path: '/' },
			{ name: project.name, path: `/${pkg}` },
			{ name: guide.title, path }
		]
	};
	seo.jsonLd = [techArticle(seo, softwareId(`/${pkg}`))];

	const link = (i: number) =>
		list[i] ? { href: `/${pkg}/docs/${list[i].slug}`, title: list[i].title } : null;
	return {
		seo,
		toc: doc.meta.toc,
		title: guide.title,
		description: guide.description,
		source: guide.source,
		component: doc.component,
		previous: link(index - 1),
		next: link(index + 1)
	};
}
