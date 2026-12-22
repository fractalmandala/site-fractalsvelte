// Checks the docs indexes that scripts/copy-docs.ts writes against the files on
// disk, and the site's own links against its routes. Fails on:
//   - a guide in docs.json with no page in src/content/docs, or a page not in docs.json
//   - an index entry whose package source no longer exists (re-run pnpm docs:copy)
//   - a fractalsvelte-ui component folder with no export in that package, or the reverse
//   - a copied page or example a route loads that isn't on disk
//   - a site-absolute link in copied docs or pages, or a website project, with no route here
// Run with `pnpm check:docs`.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PACKAGES = process.env.FRACTAL_PACKAGES ?? path.resolve(ROOT, '../../packages');
const readJson = (file: string) => JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
const errors: string[] = [];
const fromPackages = (source: string) => path.join(PACKAGES, source.replace(/^packages\//, ''));

// 1. Guides: index ↔ pages ↔ sources.
const guides: Record<string, { slug: string; source: string }[]> = readJson(
	'src/lib/generated/docs.json'
);
const contentDir = path.join(ROOT, 'src/content/docs');
const pages = new Set(
	fs.existsSync(contentDir)
		? fs
				.readdirSync(contentDir, { recursive: true })
				.filter((f) => String(f).endsWith('.md'))
				.map(String)
		: []
);
for (const [project, list] of Object.entries(guides)) {
	for (const g of list) {
		const page = `${project}/${g.slug}.md`;
		if (!pages.delete(page))
			errors.push(`docs.json lists ${page} but src/content/docs has no such page`);
		if (!fs.existsSync(fromPackages(g.source))) errors.push(`${page}: source ${g.source} is gone`);
	}
}
for (const page of pages)
	errors.push(`src/content/docs/${page} is not in docs.json — run pnpm docs:copy`);

// 2. Components: every source still exists.
const components: Record<string, { slug: string; sources: string[] }[]> = readJson(
	'src/lib/generated/components.json'
);
for (const [project, list] of Object.entries(components))
	for (const c of list)
		for (const source of c.sources)
			if (!fs.existsSync(fromPackages(source)))
				errors.push(`${project}/${c.slug}: source ${source} is gone`);

// 3. fractalsvelte-ui: documented folders and package exports match.
const fsuiExports = new Set(
	Object.keys(
		JSON.parse(fs.readFileSync(path.join(PACKAGES, 'fractalsvelte-ui/package.json'), 'utf8'))
			.exports
	)
		.map((k) => k.replace(/^\.\/?/, ''))
		.filter((k) => k && k !== 'tokens' && k !== 'package.json')
);
const fsuiDocs = new Set((components['fractalsvelte-ui'] ?? []).map((c) => c.slug));
for (const slug of fsuiDocs)
	if (!fsuiExports.has(slug)) errors.push(`fractalsvelte-ui/${slug}: documented but not exported`);
for (const slug of fsuiExports)
	if (!fsuiDocs.has(slug)) errors.push(`fractalsvelte-ui/${slug}: exported but has no docs`);

// 4. Every copied page and example the routes load is on disk.
for (const [project, list] of Object.entries(components))
	for (const c of list as { slug: string; page?: string; demo?: string }[]) {
		if (c.page && !fs.existsSync(path.join(ROOT, 'src/lib/vendor', c.page)))
			errors.push(`${project}/${c.slug}: copied page src/lib/vendor/${c.page} is missing`);
		if (
			c.demo &&
			!fs.existsSync(path.join(ROOT, `src/lib/vendor/${project}/examples/${c.demo}.svelte`))
		)
			errors.push(`${project}/${c.slug}: copied example ${c.demo} is missing`);
		if (
			project === 'fractalsvelte-shadcn' &&
			!fs.existsSync(path.join(ROOT, `src/content/components/${project}/${c.slug}.md`))
		)
			errors.push(`${project}/${c.slug}: no page in src/content/components`);
	}

// 5. Links into this site resolve to a route. Route groups don't appear in URLs;
// [param] matches one segment and [...rest] any number.
const routes = path.join(ROOT, 'src/routes');
const patterns = fs
	.readdirSync(routes, { recursive: true, encoding: 'utf8' })
	.filter((f) => /(^|\/)\+(page\.svelte|server\.ts)$/.test(f))
	// [x=matcher] routes ([icon=icon]: favicons) serve files, not pages a doc links to
	.filter((f) => !/\[[^\]]*=[^\]]*\]/.test(f))
	.map((f) => {
		const segments = path
			.dirname(f)
			.split('/')
			.filter((s) => s !== '.' && !/^\(.*\)$/.test(s));
		const body = segments
			.map((s) => (/^\[\.\.\./.test(s) ? '.*' : s.replace(/\[[^\]]+\]/g, '[^/]+')))
			.join('/');
		return new RegExp(`^/${body}$`.replace('/.*$', '(/.*)?$'));
	});
const hasRoute = (href: string) => {
	const clean = href.replace(/[#?].*$/, '').replace(/(.)\/$/, '$1');
	return patterns.some((p) => p.test(clean));
};
for (const dir of ['src/content', 'src/lib/vendor']) {
	const root = path.join(ROOT, dir);
	for (const file of fs
		.readdirSync(root, { recursive: true, encoding: 'utf8' })
		.filter((f) => /\.(md|svelte)$/.test(f))) {
		const text = fs.readFileSync(path.join(root, file), 'utf8').replace(/^```[\s\S]*?^```/gm, '');
		for (const [, href] of text.matchAll(/(?:\]\(|href=")(\/(?!\/)[^)"\s{]*)/g))
			if (!/\.(png|jpe?g|svg|webp|gif)$/.test(href) && !hasRoute(href))
				errors.push(`${dir}/${file}: link ${href} has no route`);
	}
}
const projects: { slug: string; tags: string[] }[] = readJson('src/lib/data/projects.json');
for (const p of projects.filter((p) => p.tags.includes('website')))
	if (!hasRoute(`/${p.slug}`)) errors.push(`projects.json: website project ${p.slug} has no route`);

const count = (o: Record<string, unknown[]>) => Object.values(o).reduce((n, l) => n + l.length, 0);
if (errors.length) {
	for (const e of errors) console.error(`error ${e}`);
	console.error(`\ncheck-docs: ${errors.length} error(s)`);
	process.exit(1);
}
console.log(
	`check-docs: ok — ${count(guides)} guides, ${count(components)} components, links resolve`
);
