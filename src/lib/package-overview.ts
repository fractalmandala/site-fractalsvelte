// Load data for a package's overview page: its projects.json entry, SEO, and the
// npm READMEs that scripts/sync-docs.ts copied into src/content/readme/.
import { error } from '@sveltejs/kit';
import { loadReadme } from './content.js';
import { clamp, softwareId, techArticle, type Seo } from './seo.js';
import { findProject } from './site.js';

export type OverviewLink = { href: string; label: string };

export async function packageOverview(slug: string, readmes: string[], links: OverviewLink[] = []) {
	const project = findProject(slug);
	if (!project) error(404, `${slug} is not on this site`);

	const docs = await Promise.all(
		readmes.map(async (name) => {
			const doc = await loadReadme(name);
			if (!doc) error(500, `src/content/readme/${name}.md is missing — run pnpm docs:npm`);
			return { name, component: doc.component, toc: doc.meta.toc };
		})
	);

	const path = `/${slug}`;
	const seo: Seo = {
		title: `${project.name} — Svelte 5 docs`,
		description: clamp(project.description),
		path,
		imageAlt: `${project.name} documentation`,
		breadcrumbs: [
			{ name: 'fractalsvelte', path: '/' },
			{ name: project.name, path }
		]
	};
	seo.jsonLd = [techArticle(seo, softwareId(path))];

	return { seo, project, links, docs };
}
