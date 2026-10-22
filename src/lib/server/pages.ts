// Every page on the site, with what its share image says. One list feeds the
// share images, the sitemap and llms.txt, so none of them can drift from the routes.
import { clamp } from '#lib/seo.js';
import { guides, projects } from '#lib/site.js';
import { families as iconFamilies } from '#lib/icons/catalog.js';
import { FAMILIES as animatedFamilies } from '#lib/animated/catalog.js';
import { animatedDocs } from '#lib/docs/icons-animated-docs.js';
import { docSets, groupLabel } from './docs/registry.js';

export type Card = {
	caption: string;
	eyebrow: string;
	title?: string;
	mark?: [string, string];
	subtitle?: string;
	code?: string;
};

export type SitePage = {
	path: string;
	name: string;
	description: string;
	/** Where it sits in llms.txt */
	section: string;
	modified?: string;
	card: Card;
};

/**
 * satori-html (inside sveltekit-og) doesn't decode HTML entities, so the `&` and
 * `<` Svelte escapes would print literally. Keep card text free of both.
 */
function cardText<T extends Card>(card: T): T {
	const clean = (text?: string) =>
		text?.replace(/\s&\s/g, ' and ').replace(/&/g, '+').replace(/</g, '‹');
	return {
		...card,
		eyebrow: clean(card.eyebrow)!,
		caption: clean(card.caption)!,
		title: clean(card.title),
		subtitle: clean(card.subtitle),
		code: clean(card.code)
	};
}

const iconTotal = iconFamilies.reduce((sum, family) => sum + family.count, 0);
const animatedTotal = animatedFamilies.reduce((sum, family) => sum + family.count, 0);

function build(): SitePage[] {
	const pages: SitePage[] = [
		{
			path: '/',
			name: 'fractalsvelte',
			description: 'Svelte 5 and SvelteKit packages: components, styling, icons and highlighting.',
			section: 'Overview',
			card: {
				caption: 'The suite',
				eyebrow: `${projects.length} packages · ${docSets.length} live doc sets`,
				mark: ['fractal', 'svelte'],
				subtitle: 'Svelte 5 and SvelteKit components, styling and syntax highlighting.',
				code: 'pnpm add @fractaldesign/fractalsvelte-ui'
			}
		},
		{
			path: '/fractalstyler',
			name: 'fractalstyler',
			description:
				'Lean class-based styling system in SASS: tokens, dimensions, containers, shells and interaction classes.',
			section: 'Styling',
			card: {
				caption: 'Styling system',
				eyebrow: 'fractalstyler · CSS and SASS',
				mark: ['fractal', 'styler'],
				subtitle: 'One class registry of tokens, layouts and shells for Svelte apps.',
				code: 'pnpm add @fractaldesign/fractalstyler'
			}
		}
	];

	// The fractalsvelte docs are markdown guides, not a doc set — one page each.
	for (const guide of guides['fractalstyler'] ?? []) {
		pages.push({
			path: `/fractalstyler/docs/${guide.slug}`,
			name: `fractalstyler: ${guide.title}`,
			description: guide.description,
			section: 'fractalstyler docs',
			card: {
				caption: 'Docs',
				eyebrow: 'fractalstyler documentation',
				title: guide.title,
				subtitle: clamp(guide.description, 120)
			}
		});
	}

	// The animated icons docs are markdown pages, one each, like the fractalstyler guides.
	for (const doc of animatedDocs) {
		pages.push({
			path: `/icons-animated/docs/${doc.slug}`,
			name: `Animated icons: ${doc.title}`,
			description: doc.description,
			section: 'Animated icons docs',
			card: {
				caption: 'Docs',
				eyebrow: 'Animated icons documentation',
				title: doc.title,
				subtitle: clamp(doc.description, 120)
			}
		});
	}

	// Live component docs: one index page and one page per component for every set in
	// the docs registry, so a new library's pages appear here automatically.
	for (const set of docSets) {
		const count = set.components.length;
		pages.push({
			path: set.base,
			name: `${set.title} components`,
			description: `Live documentation for all ${count} ${set.title} components.`,
			section: 'Component docs',
			card: {
				caption: 'Live docs',
				eyebrow: `${set.title} · Svelte 5`,
				title: `${count} components`,
				subtitle: set.groups.map((g) => g.label).join(' · '),
				code: set.install
			}
		});
		for (const c of set.components) {
			pages.push({
				path: `${set.base}/${c.slug}`,
				name: `${c.displayName} (${set.title}, live)`,
				description: c.description,
				section: `${set.title} live docs`,
				card: {
					caption: groupLabel(set, c.group),
					eyebrow: `Svelte 5 component · ${set.title}`,
					title: c.displayName,
					subtitle: clamp(c.description, 120),
					code: c.importSnippet ?? `import { ${c.name} }`
				}
			});
		}
	}

	pages.push({
		path: '/icons',
		name: 'fractalicons',
		description: `${iconTotal.toLocaleString()} tree-shakeable icons across ${iconFamilies.length} families, imported from short prefixes.`,
		section: 'Icons',
		card: {
			caption: 'Icons',
			eyebrow: `${iconTotal.toLocaleString()} icons · ${iconFamilies.length} families`,
			mark: ['fractal', 'icons'],
			subtitle: 'Tree-shakeable icons for Svelte 5, every family behind a short prefix.',
			code: `import { luActivity } from '@fractaldesign/icons/lucide'`
		}
	});
	for (const family of iconFamilies) {
		pages.push({
			path: `/icons/${family.id}`,
			name: `${family.label} icons`,
			description: `${family.count.toLocaleString()} ${family.label} icons, exported as ${family.prefix}* from @fractaldesign/icons/${family.id}.`,
			section: 'Icon families',
			card: {
				caption: 'Icon family',
				eyebrow: `${family.count.toLocaleString()} icons · prefix ${family.prefix}`,
				title: family.label,
				code: `@fractaldesign/icons/${family.id}`
			}
		});
	}

	pages.push({
		path: '/icons-animated',
		name: 'Animated icons',
		description: `${animatedTotal.toLocaleString()} animated icons across ${animatedFamilies.length} families, each with 22 animation templates.`,
		section: 'Icons',
		card: {
			caption: 'Animated icons',
			eyebrow: `${animatedTotal.toLocaleString()} icons · ${animatedFamilies.length} families`,
			title: 'Animated icons',
			subtitle: 'Web Animations API icons with 22 templates, easing and speed controls.',
			code: `import { Heart } from '@fractaldesign/icons-animated/phosphor'`
		}
	});
	for (const family of animatedFamilies) {
		pages.push({
			path: `/icons-animated/${family.id}`,
			name: `${family.label} animated icons`,
			description: `${family.count.toLocaleString()} animated ${family.label} icons in ${family.variants.join(', ')}.`,
			section: 'Icon families',
			card: {
				caption: 'Animated family',
				eyebrow: `${family.count.toLocaleString()} icons · ${family.variants.length} variants`,
				title: family.label,
				code: family.importPath
			}
		});
	}

	return pages.map((page) => ({ ...page, card: cardText(page.card) }));
}

export const sitePages = build();

export function findPage(path: string) {
	return sitePages.find((p) => p.path === path);
}
