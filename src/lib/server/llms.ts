// llms.txt (an index, per llmstxt.org) and llms-full.txt (every doc as plain
// markdown), so AI assistants and AI search can read and cite the docs.
import { absolute } from '#lib/seo.js';
import { guides, projects } from '#lib/site.js';
import { componentsFor } from '#lib/packages.js';
import { sitePages } from './pages';

const raw = import.meta.glob<string>('/src/content/**/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

/** The copied markdown, back to plain text: no frontmatter, no Svelte-safe escapes. */
function plain(file: string) {
	return (raw[file] ?? '')
		.replace(/^---\n[\s\S]*?\n---\n/, '')
		.replace(/&#123;/g, '{')
		.replace(/&#125;/g, '}')
		.replace(/&lt;/g, '<')
		.trim();
}

export function llmsIndex() {
	const sections = new Map<string, string[]>();
	for (const page of sitePages.slice(1)) {
		const list = sections.get(page.section) ?? [];
		list.push(`- [${page.name}](${absolute(page.path)}): ${page.description}`);
		sections.set(page.section, list);
	}
	return [
		'# fractalsvelte',
		'',
		'> Fractaldesign Svelte packages: fractalstyler (styling system), fractalsvelte-ui and fractalsvelte-shadcn (component libraries), fractalicons (static and animated icons), and negentropy-ui (Svelte UI components). Published under @fractaldesign on npm.',
		'',
		...[...sections].flatMap(([section, lines]) => [`## ${section}`, '', ...lines, '']),
		'## Optional',
		'',
		`- [Full documentation](${absolute('/llms-full.txt')}): every README, guide and component reference in one file`,
		''
	].join('\n');
}

export function llmsFull() {
	const out = ['# fractalsvelte — full documentation', ''];
	for (const project of projects) {
		out.push(`# ${project.slug}`, '', project.description, '');
		const readme = plain(`/src/content/readme/${project.slug}.md`);
		if (readme) out.push(`## ${project.name} README`, '', readme, '');
		for (const guide of guides[project.slug] ?? []) {
			out.push(
				`## ${guide.title}`,
				'',
				plain(`/src/content/docs/${project.slug}/${guide.slug}.md`),
				''
			);
		}
	}
	// Component references: the package's own markdown where the site has it.
	const vendorRaw = import.meta.glob<string>('/src/lib/vendor/fractalsvelte-ui/docs/*/*.md', {
		query: '?raw',
		import: 'default',
		eager: true
	});
	for (const slug of ['fractalsvelte-ui', 'fractalsvelte-shadcn', 'negentropy-ui']) {
		out.push(`## ${slug} component reference`, '');
		for (const c of componentsFor(slug)) {
			out.push(
				`### ${c.title}`,
				'',
				c.description ?? '',
				`Docs: ${absolute(`/${slug}/${c.slug}`)}`,
				''
			);
			if (slug === 'fractalsvelte-ui') {
				const api = vendorRaw[`/src/lib/vendor/fractalsvelte-ui/docs/${c.slug}/api.md`] ?? '';
				out.push(
					api
						.replace(/^# .*\n/, '')
						.replace(/^## /gm, '#### ')
						.trim(),
					''
				);
			}
			if (slug === 'fractalsvelte-shadcn')
				out.push(plain(`/src/content/components/${slug}/${c.slug}.md`), '');
		}
	}
	return out.join('\n');
}
