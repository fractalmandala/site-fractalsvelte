// Every page on the site, with what its share image says. One list feeds the
// share images, the sitemap and llms.txt, so none of them can drift from the routes.
import { clamp } from '#lib/seo.js';
import { findProject, guides, projects } from '#lib/site.js';
import { families as iconFamilies } from '#lib/icons/catalog.js';
import { FAMILIES as animatedFamilies } from '#lib/animated/catalog.js';
import { animatedDocs } from '#lib/docs/icons-animated-docs.js';
import { componentsFor } from '#lib/packages.js';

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
			description:
				'Svelte 5 and SvelteKit packages: a styling system, two component libraries, icons and negentropy-ui.',
			section: 'Overview',
			card: {
				caption: 'The suite',
				eyebrow: `${projects.length} packages`,
				mark: ['fractal', 'svelte'],
				subtitle: 'One styling system, two component libraries, icons and negentropy-ui.',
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

	// Overview pages for the other four packages (fractalstyler's is above).
	for (const slug of [
		'fractalsvelte-ui',
		'fractalsvelte-shadcn',
		'fractalicons',
		'negentropy-ui'
	]) {
		const project = findProject(slug);
		if (!project) throw new Error(`${slug} is missing from projects.json`);
		pages.push({
			path: `/${slug}`,
			name: project.name,
			description: clamp(project.description),
			section: 'Packages',
			card: {
				caption: 'Package',
				eyebrow: `@fractaldesign · Svelte 5`,
				title: project.name,
				subtitle: clamp(project.description, 120),
				code: `pnpm add ${project.install?.join(' ') ?? ''}`
			}
		});
	}

	pages.push({
		path: '/fractalstyler/classes',
		name: 'fractalstyler: class registry',
		description:
			'Search every fractalstyler class by name, stylesheet, declaration or description.',
		section: 'fractalstyler docs',
		card: {
			caption: 'Reference',
			eyebrow: 'fractalstyler documentation',
			title: 'Class registry',
			subtitle: 'Every class, searchable, with the declaration it expands to.'
		}
	});

	// Guides copied from each package by scripts/copy-docs.ts: one page each.
	for (const project of projects) {
		for (const guide of guides[project.slug] ?? []) {
			pages.push({
				path: `/${project.slug}/docs/${guide.slug}`,
				name: `${project.name}: ${guide.title}`,
				description: guide.description || `${guide.title}, from the ${project.name} docs.`,
				section: `${project.name} docs`,
				card: {
					caption: 'Docs',
					eyebrow: `${project.name} documentation`,
					title: guide.title,
					subtitle: clamp(guide.description, 120)
				}
			});
		}
	}

	// One page per component in the three component libraries.
	for (const slug of ['fractalsvelte-ui', 'fractalsvelte-shadcn', 'negentropy-ui']) {
		const project = findProject(slug)!;
		for (const c of componentsFor(slug)) {
			const description =
				c.description || `${c.title} from ${project.name}: live demos, props and usage notes.`;
			pages.push({
				path: `/${slug}/${c.slug}`,
				name: `${c.title} (${project.name})`,
				description,
				section: `${project.name} components`,
				card: {
					caption: c.category ?? 'Component',
					eyebrow: `Svelte 5 component · ${project.name}`,
					title: c.title,
					subtitle: clamp(description, 120),
					code: `@fractaldesign/${slug}/${c.slug}`
				}
			});
		}
	}

	// The animated icons docs are markdown pages, one each.
	for (const doc of animatedDocs) {
		pages.push({
			path: `/fractalicons/animated/docs/${doc.slug}`,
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

	pages.push({
		path: '/fractalicons/icons',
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
			path: `/fractalicons/icons/${family.id}`,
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
		path: '/fractalicons/animated',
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
			path: `/fractalicons/animated/${family.id}`,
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
