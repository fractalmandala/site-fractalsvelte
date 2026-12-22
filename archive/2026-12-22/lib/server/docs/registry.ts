// The doc-set registry: one entry per library that gets live documentation on the
// site. Adding a library is (1) copy its manifest with scripts/copy-docs.ts, (2) add
// a config below, (3) scaffold its routes with scripts/scaffold-docset.ts. Nothing
// about the routes or the rendering is written per component.
import sharedUnions from '#lib/generated/components/fractalsvelte-ui.types.json';
import { ALL_COMPONENTS, COMPONENT_GROUPS } from '#lib/docs/fractalsvelte-ui-docs.js';
import { GITHUB } from '#lib/site.js';
import {
	humanize,
	kebab,
	label,
	type DocComponent,
	type DocGroup,
	type DocLink,
	type DocProp,
	type DocSet,
	type DocType,
	type ResolvedComponent
} from '#lib/docs/model.js';

// ── raw manifest shapes (only what the adapters read) ──────────────────────────
type FractalProp = {
	name: string;
	type: string;
	optional: boolean;
	default: string | null;
	bindable: boolean;
	description: string | null;
};
type FractalComponent = {
	name: string;
	category: string;
	file: string;
	description: string;
	importSnippet: string;
	usageSnippet: string;
	extends: { base: string | null; omit?: string[] } | null;
	props: FractalProp[];
	snippets: FractalProp[];
	types: { name: string; definition: string }[];
	code: string;
};
type FractalManifest = { components: FractalComponent[] };

/** String-literal values of a union derived from the shared `as const` arrays. */
const unions = sharedUnions as Record<string, string>;
function unionTypeValues(type: string, localTypes: { name: string; definition: string }[]) {
	const own = Object.fromEntries(localTypes.map((t) => [t.name, t.definition]));
	const names = type.match(/\b[A-Z]\w*\b/g)?.filter((n) => unions[n] || own[n]) ?? [];
	const defs = [...new Set(names.map((n) => unions[n] ?? own[n]))];
	return defs.length ? defs.join(' | ') : null;
}
const literals = (values: string | null | undefined) =>
	values && /^\s*'[^']*'(\s*\|\s*'[^']*')+\s*$/.test(values)
		? [...values.matchAll(/'([^']*)'/g)].map((m) => m[1])
		: null;

// ── adapters: manifest → DocComponent ─────────────────────────────────────────
function prop(p: FractalProp, values: string | null): DocProp {
	return {
		name: p.name,
		type: p.type,
		default: p.default,
		optional: p.optional,
		description: p.description,
		values: literals(values),
		bindable: p.bindable,
		kind: 'prop',
		only: null,
		refs: null,
		alias: null
	};
}

function fromFractalsvelte(raw: FractalManifest, repo: string): DocComponent[] {
	return raw.components
		.map((c) => ({
			slug: kebab(c.name),
			name: c.name,
			displayName: humanize(c.name),
			group: c.category,
			description: c.description,
			importSnippet: c.importSnippet,
			examples: c.usageSnippet?.trim() ? [c.usageSnippet.trim()] : [],
			props: c.props.map((p) => prop(p, unionTypeValues(p.type, c.types ?? []))),
			snippets: c.snippets.map((p) => ({
				...prop(p, unionTypeValues(p.type, c.types ?? [])),
				kind: 'snippet' as const
			})),
			types: (c.types ?? []).map<DocType>((t) => ({
				name: t.name,
				kind: 'type',
				definition: t.definition,
				doc: null
			})),
			extends: c.extends?.base ? { base: c.extends.base, omit: c.extends.omit ?? [] } : null,
			tokens: [],
			classes: [],
			renames: {},
			motion: null,
			hasChildren: false,
			hasPreview: true,
			uses: [],
			source: c.code ? { code: c.code, file: c.file } : null,
			file: c.file,
			slots: []
		}))
		.sort((a, b) => a.name.localeCompare(b.name));
}

// The live fractalsvelte-ui catalog is the single source of truth for its doc set:
// share images, sitemap.xml and llms.txt all list exactly the documented components.
function fromFractalsvelteCatalog(): DocComponent[] {
	return ALL_COMPONENTS.map((c) => ({
		slug: c.slug,
		name: c.name,
		displayName: c.name,
		group: c.group,
		description: c.description,
		importSnippet: c.importCode,
		examples: c.usageCode?.trim() ? [c.usageCode.trim()] : [],
		props: c.props.map<DocProp>((p) => ({
			name: p.name,
			type: p.type,
			default: p.default ?? null,
			optional: !p.required,
			description: p.description,
			values: null,
			bindable: false,
			kind: 'prop',
			only: null,
			refs: null,
			alias: null
		})),
		snippets: [],
		types: [],
		extends: c.extendsAttr ? { base: c.extendsAttr, omit: [] } : null,
		tokens: [],
		classes: [],
		renames: {},
		motion: null,
		hasChildren: false,
		hasPreview: true,
		uses: [],
		source: null,
		file: null,
		slots: []
	}));
}

// ── set configs ───────────────────────────────────────────────────────────────
type SetConfig = {
	id: string;
	base: string;
	title: string;
	pkg: string;
	repo: string;
	intro: string;
	order: DocGroup[];
	install: string;
	setup: string;
	use: string;
	wrapPreview: boolean;
	components: DocComponent[];
};

const fractalUiGroups: DocGroup[] = COMPONENT_GROUPS.map((g) => ({ id: g.id, label: g.label }));

const GITHUB_BASE = `${GITHUB}/`;

const fractalsvelteSetup = `<script>
	// once, in src/routes/+layout.svelte
	import '@fractaldesign/fractalsvelte-ui/tokens.css';
	let { children } = $props();
</script>

{@render children()}`;

const fractalsvelteUse = `<script>
	import { Button, Badge } from '@fractaldesign/fractalsvelte-ui';
</script>

<Button variant="primary">Deploy</Button>
<Badge variant="success">Live</Badge>`;

const SETS: SetConfig[] = [
	{
		id: 'fractalsvelte-ui',
		base: '/fractalsvelte-ui',
		title: 'fractalsvelte-ui',
		pkg: '@fractaldesign/fractalsvelte-ui',
		repo: 'fractalsvelte-ui',
		intro:
			'Svelte 5 components, each rendered live from the published package — with its variants, props, snippets and the exact code behind every preview.',
		order: fractalUiGroups,
		install: 'pnpm add @fractaldesign/fractalsvelte-ui',
		setup: fractalsvelteSetup,
		use: fractalsvelteUse,
		wrapPreview: true,
		components: fromFractalsvelteCatalog()
	},
];

function buildSet(config: SetConfig, order: number): DocSet {
	const ids = new Set(config.order.map((g) => g.id));
	const groups: DocGroup[] = config.order
		.map((g) => g)
		.filter((g) => config.components.some((c) => c.group === g.id))
		.concat(
			[...new Set(config.components.map((c) => c.group))]
				.filter((id) => !ids.has(id))
				.map((id) => ({ id, label: label(id) }))
		);
	return {
		id: config.id,
		base: config.base,
		title: config.title,
		package: config.pkg,
		repo: config.repo,
		intro: config.intro,
		order,
		components: config.components,
		groups,
		install: config.install,
		setup: config.setup,
		use: config.use,
		wrapPreview: config.wrapPreview,
		blobBase: `${GITHUB_BASE}${config.repo}/blob/main/`
	};
}

export const docSets: DocSet[] = SETS.map((s, i) => buildSet(s, i));

export const docSetById: Record<string, DocSet> = Object.fromEntries(docSets.map((s) => [s.id, s]));

export function getSet(id: string): DocSet | undefined {
	return docSetById[id];
}

export function groupLabel(set: DocSet, id: string): string {
	return set.groups.find((g) => g.id === id)?.label ?? label(id);
}

/** The left-rail tree: display names and links, grouped, in catalogue order. */
export function navFor(set: DocSet) {
	return set.groups
		.map((g) => ({
			id: g.id,
			label: g.label,
			links: set.components
				.filter((c) => c.group === g.id)
				.map((c) => ({ name: c.displayName, slug: c.slug }))
		}))
		.filter((g) => g.links.length);
}

export function sourceUrl(set: DocSet, component: DocComponent): string | null {
	return component.file ? `${set.blobBase}${component.file}` : null;
}

/** Resolve a component with its group label, related links, neighbours and URL. */
export function resolveComponent(set: DocSet, slug: string): ResolvedComponent | undefined {
	const index = set.components.findIndex((c) => c.slug === slug);
	if (index < 0) return undefined;
	const c = set.components[index];
	const link = (name: string): DocLink | undefined => {
		const x = set.components.find((y) => y.name === name);
		return x ? { name: x.displayName, slug: x.slug } : undefined;
	};
	const uses = c.uses.map(link).filter((x): x is DocLink => !!x);
	const usedBy = set.components
		.filter((x) => x.uses.includes(c.name))
		.map((x) => ({ name: x.displayName, slug: x.slug }));
	const neighbor = (n: number): DocLink | undefined => {
		const x = set.components[index + n];
		return x ? { name: x.displayName, slug: x.slug } : undefined;
	};
	return {
		...c,
		groupLabel: groupLabel(set, c.group),
		uses,
		usedBy,
		previous: neighbor(-1),
		next: neighbor(1),
		path: `${set.base}/${slug}`,
		sourceUrl: sourceUrl(set, c)
	};
}
