// The docs indexes written by scripts/copy-docs.ts, shaped for each package's nav.
import componentIndex from './generated/components.json';
import { guides } from './site.js';

export type ComponentEntry = {
	slug: string;
	title: string;
	description?: string;
	category?: string;
	status?: string;
	parts?: string[];
	demos?: { id: string; description: string }[];
	/** shadcn: the copied example that renders this component live */
	demo?: string;
	/** the package's own page, copied under src/lib/vendor/ */
	page?: string;
	sections?: { id: string; title: string }[];
	sources: string[];
};

export type NavGroup = { id: string; label: string; links: { name: string; slug: string }[] };

export const componentsFor = (pkg: string) =>
	((componentIndex as Record<string, ComponentEntry[]>)[pkg] ?? []) as ComponentEntry[];

export const findComponent = (pkg: string, slug: string) =>
	componentsFor(pkg).find((c) => c.slug === slug);

/** Overview, guides, then components (by category when the package has them). */
export function navGroups(pkg: string, extra: NavGroup[] = []): NavGroup[] {
	const groups: NavGroup[] = [
		{ id: 'start', label: 'Start', links: [{ name: 'Overview', slug: '' }] },
		...extra
	];
	const docs = guides[pkg] ?? [];
	if (docs.length)
		groups.push({
			id: 'guides',
			label: 'Guides',
			links: docs.map((g) => ({ name: g.title, slug: `docs/${g.slug}` }))
		});
	const byCategory = new Map<string, NavGroup['links']>();
	for (const c of componentsFor(pkg)) {
		const label = c.category ?? 'Components';
		byCategory.set(label, [...(byCategory.get(label) ?? []), { name: c.title, slug: c.slug }]);
	}
	for (const [label, links] of byCategory)
		groups.push({
			id: `c-${label}`,
			label,
			links: links.sort((a, b) => a.name.localeCompare(b.name))
		});
	return groups;
}
