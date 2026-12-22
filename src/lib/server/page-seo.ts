// SEO for pages whose title and description already live in pages.ts.
import { error } from '@sveltejs/kit';
import { clamp, fitTitle, type Seo } from '#lib/seo.js';
import { findPage } from './pages';

export function seoFor(path: string, crumbs: { name: string; path: string }[] = []): Seo {
	const page = findPage(path);
	if (!page) error(404, 'Not found');
	return {
		title: fitTitle(`${page.name} — fractalsvelte`, page.name),
		description: clamp(page.description),
		path,
		imageAlt: page.name,
		breadcrumbs: [{ name: 'fractalsvelte', path: '/' }, ...crumbs, { name: page.name, path }]
	};
}
