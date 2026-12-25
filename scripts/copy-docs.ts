// Copies each package's own documentation from its folder in the monorepo into
// the site, and writes the indexes the routes read:
//   - prose guides     → src/content/docs/<project>/<slug>.md + src/lib/generated/docs.json
//   - component docs   → src/lib/generated/components.json (sources, titles, parts, demos)
// Every source below must exist; a missing file or folder stops the run with its
// path. Run with `pnpm docs:copy` (or `pnpm docs:sync` for all). Set
// FRACTAL_PACKAGES to point at a different packages folder.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { ROOT, mapProse, toMdsvex, writeFile } from './lib/content.ts';

const PACKAGES = process.env.FRACTAL_PACKAGES ?? path.resolve(ROOT, '../../packages');
const GH = 'https://github.com/fractalmandala';

const problems: string[] = [];
const abs = (rel: string) => path.join(PACKAGES, rel);
function need(rel: string) {
	if (!existsSync(abs(rel))) problems.push(`missing source: packages/${rel}`);
	return rel;
}
const read = (rel: string) => fs.readFile(abs(rel), 'utf8');

/** Markdown files under a folder (recursively), relative to PACKAGES, sorted. */
async function mdFiles(dir: string, skip: (rel: string) => boolean = () => false) {
	need(dir);
	if (!existsSync(abs(dir))) return [];
	const entries = await fs.readdir(abs(dir), { recursive: true });
	const files = entries
		.filter((f) => f.endsWith('.md'))
		.map((f) => path.join(dir, f))
		.filter((f) => !skip(path.relative(dir, f)))
		.sort();
	if (!files.length) problems.push(`no markdown in packages/${dir}`);
	return files;
}

function frontmatter(md: string) {
	const block = /^---\n([\s\S]*?)\n---\n/.exec(md)?.[1] ?? '';
	const field = (key: string) =>
		/^(?:"|')?(.*?)(?:"|')?$/.exec(
			new RegExp(`^${key}:\\s*(.*)$`, 'm').exec(block)?.[1] ?? ''
		)?.[1] ?? '';
	return { title: field('title'), description: field('description') };
}

// ── package → sources ─────────────────────────────────────────────────────────
type Guide = { slug: string; file: string; title?: string; description?: string };
type Package = {
	/** Site-absolute link prefix the package's own docs site uses, e.g. /docs/ */
	linkPrefix?: string;
	/** Folders (relative to PACKAGES) where those site-absolute links' files live */
	linkRoots?: string[];
	guides: () => Promise<Guide[]>;
};

const numbered = (file: string) => path.basename(file, '.md').replace(/^\d+[a-z]?-/, '');

const SOURCES: Record<string, Package> = {
	fractalstyler: {
		guides: async () => [
			{ slug: 'introduction', file: need('fractalstyler/docs/introduction.md') },
			...(await mdFiles('fractalstyler/docs', (f) => !/^\d/.test(f))).map((file) => ({
				slug: numbered(file),
				file
			})),
			{
				slug: 'class-registry',
				file: need('fractalstyler/registry.md'),
				title: 'Class registry',
				description:
					'Every class in the registry, by stylesheet, with the declarations it expands to.'
			},
			{
				slug: 'agent-skill',
				file: need('fractalstyler/skills/fractalstyler-master/SKILL.md'),
				title: 'Agent skill',
				description: 'The rules a coding agent follows to compose with fractalstyler.'
			}
		]
	},
	'fractalsvelte-ui': {
		guides: async () => [
			{
				slug: 'documentation',
				file: need('fractalsvelte-ui/DOCUMENTATION.md'),
				title: 'How the docs are written',
				description: 'The contract each component follows: api.md, demos.md and comments.md.'
			},
			{
				slug: 'pitfalls',
				file: need('fractalsvelte-ui/PITFALLS.md'),
				title: 'Pitfalls',
				description: 'Known traps when composing fractalsvelte-ui components, and their fixes.'
			}
		]
	},
	'fractalsvelte-shadcn': {
		linkPrefix: '/docs/',
		linkRoots: ['fractalsvelte-shadcn/docs/content'],
		// Component pages go to the component index; changelog is upstream shadcn history.
		guides: async () =>
			(
				await mdFiles(
					'fractalsvelte-shadcn/docs/content',
					(f) => f.startsWith('components/') || f.startsWith('changelog')
				)
			).map((file) => ({
				slug: path
					.relative('fractalsvelte-shadcn/docs/content', file)
					.replace(/\.md$/, '')
					.replace(/\/index$/, '')
					.replace(/\//g, '-'),
				file
			}))
	},
	fractalicons: {
		guides: async () => [
			...(await mdFiles('fractalicons/packages/icons/docs')).map((file) => ({
				slug: numbered(file),
				file
			})),
			{
				slug: 'animated-map',
				file: need('fractalicons/ANIMATED-MAP.md'),
				title: 'Animated map',
				description: 'Which animation templates work on which icon families, as measured in Chrome.'
			}
		]
	},
	'negentropy-ui': {
		linkPrefix: '/documentation/',
		linkRoots: ['negentropy-ui/src/docs/guides', 'negentropy-ui/src/docs/pages'],
		guides: async () => [
			{
				slug: 'getting-started',
				file: need('negentropy-ui/src/docs/guides/getting-started.md'),
				title: 'Getting started',
				description:
					'Install negentropy-ui, import its three stylesheets and render a first component.'
			},
			{
				slug: 'patterns',
				file: need('negentropy-ui/src/docs/guides/patterns.md'),
				title: 'Usage patterns',
				description:
					'Parts, class merging, render props and the conventions every component shares.'
			},
			{
				slug: 'theming',
				file: need('negentropy-ui/src/docs/guides/theming.md'),
				title: 'Theming',
				description: 'The semantic tokens behind every component, and how to change them.'
			}
		]
	}
};

// ── markdown clean-up ─────────────────────────────────────────────────────────
// Package docs written as mdsvex use their own Svelte components (Steps, PMInstall,
// ComponentPreview…). Those don't exist here: drop the script block and the tags,
// keep the prose between them, and turn install widgets into plain commands.
// Attributes, with quoted or {…} values that may hold a `>`.
const ATTRS = `(?:\\s+[^\\s"'>/=]+(?:=(?:"[^"]*"|'[^']*'|\\{[^}]*\\}))?)*`;
function stripSvelte(md: string) {
	const body = md.replace(/^---\n[\s\S]*?\n---\n/, '');
	return mapProse(body.replace(/^<script[\s\S]*?<\/script>\s*/m, ''), (text) =>
		text
			.replace(/^[ \t]*<PMInstall\s+command="([^"]+)"\s*\/>[ \t]*$/gm, '```sh\npnpm add $1\n```')
			.replace(/^[ \t]*<Step>\s*(.+?)\s*<\/Step>[ \t]*$/gm, '### $1')
			.replace(/^[ \t]*<([A-Z][\w.]*)(?:\s[^>]*)?>.*<\/\1>[ \t]*$/gm, '')
			.replace(new RegExp(`^[ \\t]*<\\/?[A-Z][\\w.]*${ATTRS}\\s*\\/?>[ \\t]*$`, 'gm'), '')
			.replace(/^[ \t]*\{[#/:@][^}]*\}[ \t]*$/gm, '')
			.replace(/^[ \t]*<([a-z]+)><\/\1>[ \t]*$/gm, '')
			.replace(/\n{3,}/g, '\n\n')
	);
}

/**
 * Site-absolute links from the package's own docs site, pointed at the file in its
 * repo. A link with no file behind it (a page of that site, not a doc) keeps its
 * label as plain text, so nothing here points at a route this site doesn't have.
 */
const unlinked: string[] = [];
function relink(md: string, pkg: Package, from: string) {
	if (!pkg.linkRoots) return md;
	// Split on fenced blocks only: link labels often hold `code`, which mapProse would cut.
	return md
		.split(/(^```[\s\S]*?^```)/m)
		.map((part, i) =>
			i % 2
				? part
				: part.replace(
						/\[([^\]]*)\]\((\/[^)#\s]*)(#[^)\s]*)?\)/g,
						(whole, label: string, href: string, hash = '') => {
							const target =
								pkg.linkPrefix && href.startsWith(pkg.linkPrefix)
									? href.slice(pkg.linkPrefix.length)
									: href.slice(1);
							for (const root of pkg.linkRoots ?? [])
								for (const candidate of [`${target}.md`, `${target}/index.md`])
									if (target && existsSync(abs(path.join(root, candidate))))
										return `[${label}](${blobUrl(root, candidate)}${hash})`;
							unlinked.push(`${from}: ${href}`);
							return label;
						}
					)
		)
		.join('');
}

/** GitHub URL for a file under a package folder: owner repo is the first path segment. */
function blobUrl(root: string, file: string) {
	const [repo, ...rest] = root.split('/');
	return `${GH}/${repo}/blob/main/${[...rest, file].join('/')}`;
}

// ── guides → pages + docs.json ────────────────────────────────────────────────
type GuideIndex = { slug: string; title: string; description: string; source: string };
const index: Record<string, GuideIndex[]> = {};
const pending: { rel: string; contents: string }[] = [];

for (const [project, pkg] of Object.entries(SOURCES)) {
	index[project] = [];
	for (const guide of await pkg.guides()) {
		if (!existsSync(abs(guide.file))) continue; // already reported by need()
		const md = await read(guide.file);
		const fm = frontmatter(md);
		const title = guide.title ?? fm.title;
		const description = guide.description ?? fm.description;
		if (!title) problems.push(`packages/${guide.file}: no title (frontmatter or SOURCES)`);
		const body = relink(stripSvelte(md), pkg, guide.file).replace(
			/^GENERATED FILE[\s\S]*?\n\n/m,
			''
		);
		pending.push({
			rel: `src/content/docs/${project}/${guide.slug}.md`,
			contents: toMdsvex(body, {
				title,
				description,
				source: `packages/${guide.file}`,
				blobBase: blobUrl(path.dirname(guide.file), '')
			})
		});
		index[project].push({ slug: guide.slug, title, description, source: `packages/${guide.file}` });
	}
	// Same title in two folders (installation/astro, dark-mode/astro): name the folder.
	for (const g of index[project]) {
		const twins = index[project].filter((o) => o.title === g.title);
		if (twins.length < 2) continue;
		for (const t of twins) {
			const folder = path.basename(path.dirname(t.source));
			t.title = `${folder.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())}: ${t.title.replace(/^[^:]*: /, '')}`;
		}
	}
	const slugs = index[project].map((g) => g.slug);
	for (const dup of slugs.filter((s, i) => slugs.indexOf(s) !== i))
		problems.push(`${project}: two guides share the slug “${dup}”`);
}

// ── component docs → components.json ──────────────────────────────────────────
type DemoEntry = { id: string; description: string };
type ComponentIndex = {
	slug: string;
	title: string;
	description?: string;
	category?: string;
	status?: string;
	parts?: string[];
	demos?: DemoEntry[];
	/** the package's own live page for this component, copied to src/lib/vendor/<package>/ */
	page?: string;
	demo?: string;
	/** negentropy-ui: the <Section> headings of its page, for the table of contents */
	sections?: { id: string; title: string }[];
	sources: string[];
};
const components: Record<string, ComponentIndex[]> = {};

// Live pages and demos, copied with their imports pointed at the published package.
const vendored: { rel: string; contents: string }[] = [];
// Each package's static folder, for the images its pages and examples load by root path.
const STATIC: Record<string, string> = {
	'fractalsvelte-ui': 'fractalsvelte-ui/static',
	'fractalsvelte-shadcn': 'fractalsvelte-shadcn/docs/static',
	'negentropy-ui': 'negentropy-ui/static'
};
const assets = new Map<string, string>();
const missingAssets = new Set<string>();
// Its own docs-site links, pointed at the matching page here.
const LINKS: Record<string, (target: string) => string | undefined> = {
	'fractalsvelte-ui': (t) =>
		/^\/components\/([a-z-]+)$/.exec(t)?.[1]?.replace(/^/, '/fractalsvelte-ui/'),
	'negentropy-ui': (t) => {
		const slug = /^\/(?:documentation|docs)\/([a-z-]+)$/.exec(t)?.[1];
		if (!slug) return undefined;
		return ['getting-started', 'patterns', 'theming'].includes(slug)
			? `/negentropy-ui/docs/${slug}`
			: `/negentropy-ui/${slug}`;
	}
};
function localise(pkg: string, contents: string) {
	return contents.replace(/(["'(])(\/[A-Za-z0-9_./-]+)/g, (whole, q: string, target: string) => {
		const page = LINKS[pkg]?.(target);
		if (page) return q + page;
		if (!/\.(png|jpe?g|svg|webp|gif)$/.test(target) || !STATIC[pkg]) return whole;
		const file = path.join(STATIC[pkg], target);
		if (!existsSync(abs(file))) {
			missingAssets.add(`${pkg}: ${target}`);
			return whole;
		}
		assets.set(`static/vendor/${pkg}${target}`, file);
		return `${q}/vendor/${pkg}${target}`;
	});
}
function vendor(rel: string, contents: string, from: string) {
	const pkg = rel.split('/')[0];
	if (/\.(svelte|md)$/.test(rel)) contents = localise(pkg, contents);
	const stray =
		/from ['"](?:\$lib\/|#lib\/(?!docs\/negentropy-kit)|#docs|\.\.\/\.\.\/\.\.\/)[^'"]*['"]/.exec(
			contents
		);
	if (stray) problems.push(`packages/${from}: unmapped import ${stray[0]}`);
	vendored.push({ rel, contents });
}
async function vendorDir(dir: string, to: string) {
	need(dir);
	if (!existsSync(abs(dir))) return;
	for (const f of (await fs.readdir(abs(dir), { recursive: true })).map(String).sort())
		if (/\.(svelte|ts|js)$/.test(f))
			vendor(path.join(to, f), await read(path.join(dir, f)), path.join(dir, f));
}

await vendorDir('fractalsvelte-ui/src/workbench', 'fractalsvelte-ui/workbench');

// fractalsvelte-ui: one folder per component, each with api.md, demos.md, comments.md.
{
	const dir = need('fractalsvelte-ui/src/lib/components');
	const slugs = existsSync(abs(dir))
		? (await fs.readdir(abs(dir), { withFileTypes: true }))
				.filter((d) => d.isDirectory())
				.map((d) => d.name)
				.sort()
		: [];
	components['fractalsvelte-ui'] = [];
	for (const slug of slugs) {
		const files = ['api.md', 'demos.md', 'comments.md'].map((f) => need(`${dir}/${slug}/${f}`));
		if (!files.every((f) => existsSync(abs(f)))) continue;
		const [api, demos] = await Promise.all([read(files[0]), read(files[1])]);
		const title = /^#\s+(.+?)(?:\s+API)?\s*$/m.exec(api)?.[1];
		if (!title) problems.push(`packages/${files[0]}: no “# Name API” heading`);
		const parts = [...api.matchAll(/^##\s+(\S+)\s*$/gm)].map((m) => m[1]);
		if (!parts.length) problems.push(`packages/${files[0]}: no “## Part” sections`);
		const demoList = [...demos.matchAll(/^- `([^`]+)` — (.+)$/gm)].map((m) => ({
			id: m[1],
			description: m[2]
		}));
		// The workbench page is the component's live doc: demos, API table, notes. A
		// component with no listed demos (Provider) has no page there.
		const route = `fractalsvelte-ui/src/routes/components/${slug}/+page.svelte`;
		let page: string | undefined;
		if (existsSync(abs(route))) {
			page = `fractalsvelte-ui/pages/${slug}.svelte`;
			const source = (await read(route))
				.replaceAll(`'../../../workbench/`, `'../workbench/`)
				.replace(
					/'\.\.\/\.\.\/\.\.\/lib\/components\/([a-z-]+)\/(api|comments|demos)\.md\?raw'/g,
					`'../docs/$1/$2.md?raw'`
				);
			vendor(page, source, route);
		} else if (demoList.length) problems.push(`missing source: packages/${route}`);
		vendor(`fractalsvelte-ui/docs/${slug}/api.md`, api, files[0]);
		vendor(`fractalsvelte-ui/docs/${slug}/demos.md`, demos, files[1]);
		vendor(`fractalsvelte-ui/docs/${slug}/comments.md`, await read(files[2]), files[2]);
		components['fractalsvelte-ui'].push({
			slug,
			title: title ?? slug,
			parts,
			demos: demoList,
			page,
			sources: [...files, ...(page ? [route] : [])].map((f) => `packages/${f}`)
		});
	}
}

// fractalsvelte-shadcn: one markdown page per component, titled in frontmatter. Its
// <ComponentPreview name="…"> example is copied too, when every import it makes
// resolves to the published package or a library the site installs; the rest show
// their docs without a live demo (listed in the run's output).
components['fractalsvelte-shadcn'] = [];
const shadcnPages: { rel: string; contents: string }[] = [];
const noDemo: string[] = [];
{
	const exportsFile = need('fractalsvelte-shadcn/packages/ui/package.json');
	const exported = new Set(
		existsSync(abs(exportsFile))
			? Object.keys(JSON.parse(await read(exportsFile)).exports).map((k) => k.replace(/^\.\/?/, ''))
			: []
	);
	const examples = 'fractalsvelte-shadcn/docs/src/lib/registry/examples';
	const KEEP = /^(svelte|svelte\/.*|@internationalized\/date|@lucide\/svelte\/icons\/[a-z0-9-]+)$/;
	for (const file of await mdFiles(
		'fractalsvelte-shadcn/docs/content/components',
		(f) => f === 'index.md'
	)) {
		const slug = path.basename(file, '.md');
		const md = await read(file);
		const { title, description } = frontmatter(md);
		if (!title) problems.push(`packages/${file}: no frontmatter title`);
		const preview = /<ComponentPreview[^>]*\bname="([^"]+)"/.exec(md)?.[1];
		let demo: string | undefined;
		if (preview) {
			const example = `${examples}/${preview}.svelte`;
			if (!existsSync(abs(example))) noDemo.push(`${slug}: example ${preview} not found`);
			else {
				let source = await read(example);
				const unmapped: string[] = [];
				source = source.replace(/from ["']([^"']+)["']/g, (whole, spec: string) => {
					const ui = /^\$lib\/registry\/ui\/([a-z-]+)\/index\.js$/.exec(spec)?.[1];
					if (ui && exported.has(ui)) return `from "@fractaldesign/fractalsvelte-shadcn/${ui}"`;
					if (spec === '$lib/utils.js') return 'from "@fractaldesign/fractalsvelte-shadcn/utils"';
					if (KEEP.test(spec)) return whole;
					unmapped.push(spec);
					return whole;
				});
				if (unmapped.length) noDemo.push(`${slug}: ${preview} imports ${unmapped.join(', ')}`);
				else {
					demo = preview;
					vendor(`fractalsvelte-shadcn/examples/${preview}.svelte`, source, example);
				}
			}
		} else noDemo.push(`${slug}: no ComponentPreview`);
		shadcnPages.push({
			rel: `src/content/components/fractalsvelte-shadcn/${slug}.md`,
			contents: toMdsvex(relink(stripSvelte(md), SOURCES['fractalsvelte-shadcn'], file), {
				title,
				description,
				source: `packages/${file}`,
				blobBase: blobUrl(path.dirname(file), '')
			})
		});
		components['fractalsvelte-shadcn'].push({
			slug,
			title,
			description,
			demo,
			sources: [`packages/${file}`, ...(demo ? [`packages/${examples}/${demo}.svelte`] : [])]
		});
	}
}

// negentropy-ui: its registry lists every component; each has a page and a demos folder.
// The pages are Svelte (mdsvex) that use the package's docs kit; they're copied with
// `#lib/components/x` pointed at the published package and `#docs` at the site's kit
// (src/lib/docs/negentropy-kit), keeping their relative ../data and ../../demos paths.
{
	const registry = need('negentropy-ui/src/lib/registry.json');
	type Entry = {
		name: string;
		slug: string;
		description: string;
		category: string;
		status: string;
	};
	const list: Entry[] = existsSync(abs(registry))
		? JSON.parse(await read(registry)).components
		: [];
	const exportsFile = need('negentropy-ui/package.json');
	const exported = new Set(
		existsSync(abs(exportsFile))
			? Object.keys(JSON.parse(await read(exportsFile)).exports).map((k) => k.replace(/^\.\/?/, ''))
			: []
	);
	const rewrite = (source: string, from: string) =>
		source
			.replace(/from (["'])#lib\/components\/([a-z-]+)\1/g, (whole, q: string, name: string) => {
				if (!exported.has(name))
					problems.push(`packages/${from}: #lib/components/${name} is not exported`);
				return `from ${q}@fractaldesign/negentropy-ui/${name}${q}`;
			})
			.replace(
				/from (["'])#docs\/kit\/([A-Za-z]+)\.svelte\1/g,
				'from $1#lib/docs/negentropy-kit/$2.svelte$1'
			)
			.replace(/from (["'])#docs\1/g, 'from $1#lib/docs/negentropy-kit/index.js$1');
	const copyTree = async (dir: string, to: string, pattern: RegExp) => {
		need(dir);
		if (!existsSync(abs(dir))) return;
		for (const f of (await fs.readdir(abs(dir), { recursive: true })).map(String).sort())
			if (pattern.test(f)) {
				const from = path.join(dir, f);
				vendor(path.join(to, f), rewrite(await read(from), from), from);
			}
	};
	await copyTree('negentropy-ui/src/docs/pages', 'negentropy-ui/docs/pages', /\.md$/);
	await copyTree('negentropy-ui/src/docs/guides', 'negentropy-ui/docs/guides', /\.md$/);
	await copyTree('negentropy-ui/src/docs/data', 'negentropy-ui/docs/data', /\.ts$/);
	await copyTree('negentropy-ui/src/demos', 'negentropy-ui/demos', /\.svelte$/);

	// Its theme sets the palette on :root, which would recolour the whole site; scope it
	// to [data-negentropy], the attribute on every live demo.
	// The demos' utility classes (flex, gap-3, text-fg …), generated in the package by
	// scripts/build-utilities.mjs; their names don't collide with fractalstyler's.
	const utilities = need('negentropy-ui/src/lib/utilities.css');
	if (existsSync(abs(utilities)))
		vendored.push({ rel: 'negentropy-ui/utilities.css', contents: await read(utilities) });

	const theme = need('negentropy-ui/src/lib/theme.css');
	if (existsSync(abs(theme))) {
		const scoped = (await read(theme))
			.replace(/^:root(?=\s*[,{])/gm, '[data-negentropy]')
			.replace(/^\[data-mode="(dark|light)"\](?=\s*[,{])/gm, '[data-mode="$1"] [data-negentropy]');
		if (/^:root/m.test(scoped)) problems.push(`packages/${theme}: a :root rule was left unscoped`);
		vendored.push({
			rel: 'negentropy-ui/theme.scoped.css',
			contents: `/* Generated by scripts/copy-docs.ts from packages/${theme}, scoped to [data-negentropy]. */\n${scoped}\n[data-negentropy] {\n  font-family: var(--font-sans);\n  color: var(--text-primary);\n}\n`
		});
	}

	components['negentropy-ui'] = [];
	for (const c of list) {
		const page = need(`negentropy-ui/src/docs/pages/${c.slug}.md`);
		const sections = existsSync(abs(page))
			? [...(await read(page)).matchAll(/<Section\s+id="([^"]+)"\s+title="([^"]+)"/g)].map((m) => ({
					id: m[1],
					title: m[2]
				}))
			: [];
		components['negentropy-ui'].push({
			slug: c.slug,
			title: c.name,
			description: c.description,
			category: c.category,
			status: c.status,
			page: `negentropy-ui/docs/pages/${c.slug}.md`,
			sections,
			sources: [page, need(`negentropy-ui/src/demos/${c.slug}`)].map((f) => `packages/${f}`)
		});
	}
}

// ── write, or fail with every problem at once ────────────────────────────────
if (problems.length) {
	for (const p of problems) console.error(`copy-docs: ${p}`);
	console.error(`\ncopy-docs: ${problems.length} problem(s); nothing written.`);
	process.exit(1);
}

await fs.rm(path.join(ROOT, 'src/content/docs'), { recursive: true, force: true });
for (const { rel, contents } of pending) await writeFile(rel, contents);
await fs.rm(path.join(ROOT, 'src/content/components'), { recursive: true, force: true });
for (const { rel, contents } of shadcnPages) await writeFile(rel, contents);
await fs.rm(path.join(ROOT, 'static/vendor'), { recursive: true, force: true });
for (const [to, from] of assets) {
	await fs.mkdir(path.dirname(path.join(ROOT, to)), { recursive: true });
	await fs.copyFile(abs(from), path.join(ROOT, to));
}
await fs.rm(path.join(ROOT, 'src/lib/vendor'), { recursive: true, force: true });
for (const { rel, contents } of vendored) await writeFile(`src/lib/vendor/${rel}`, contents);
await writeFile('src/lib/generated/docs.json', JSON.stringify(index, null, '\t') + '\n');
await writeFile('src/lib/generated/components.json', JSON.stringify(components, null, '\t') + '\n');

for (const link of unlinked) console.warn(`unlinked (no file behind it): ${link}`);
for (const [project, list] of Object.entries(index))
	console.log(`docs/${project}: ${list.length} guides`);
console.log(`vendor: ${vendored.length} files, ${assets.size} images`);
for (const a of missingAssets) console.log(`image not in the package (left as is): ${a}`);
for (const reason of noDemo) console.log(`no live demo: fractalsvelte-shadcn/${reason}`);
for (const [project, list] of Object.entries(components))
	console.log(`components/${project}: ${list.length} components`);
