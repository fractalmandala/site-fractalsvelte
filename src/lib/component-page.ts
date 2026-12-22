// SEO and lookup shared by every /<package>/<component> page.
import { error } from '@sveltejs/kit';
import { findComponent, type ComponentEntry } from './packages.js';
import { clamp, fitTitle, softwareId, techArticle, type Seo } from './seo.js';
import { findProject } from './site.js';

export function componentPage(pkg: string, slug: string) {
	const project = findProject(pkg);
	const entry = findComponent(pkg, slug);
	if (!project || !entry) error(404, 'No such component');

	const path = `/${pkg}/${slug}`;
	const seo: Seo = {
		title: fitTitle(
			`${entry.title} — ${project.name} Svelte 5 component`,
			`${entry.title} — ${project.name}`
		),
		description: clamp(
			entry.description
				? `${entry.title} (${project.name}): ${entry.description}`
				: `${entry.title} from ${project.name}: live demos, every prop and its accepted values, and usage notes.`
		),
		path,
		imageAlt: `${entry.title}, a ${project.name} component`,
		type: 'article',
		breadcrumbs: [
			{ name: 'fractalsvelte', path: '/' },
			{ name: project.name, path: `/${pkg}` },
			{ name: entry.title, path }
		]
	};
	seo.jsonLd = [techArticle(seo, softwareId(`/${pkg}`))];
	return { seo, entry: entry as ComponentEntry, project };
}
