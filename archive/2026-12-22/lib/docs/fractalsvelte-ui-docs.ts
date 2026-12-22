// The fractalsvelte-ui v2 docs catalogue: one entry per documented component. It feeds
// the /fractalsvelte-ui routes and src/lib/server/pages.ts (share images, sitemap and
// llms.txt), so adding a component here is all it takes to list it everywhere.
import { COMPONENT_SPEC, type ComponentName, type StylePropKey } from '@fractaldesign/fractalsvelte-ui';
import type { TocEntry } from '#lib/content.js';
import { itemList, absolute, softwareId, techArticle, type Seo } from '#lib/seo.js';

export interface PropDoc {
	name: string;
	type: string;
	default?: string;
	required?: boolean;
	description: string;
}

type SpecProps<S extends ComponentName> = (typeof COMPONENT_SPEC)[S]['props'];

/** Defaults keyed and valued by the component's own COMPONENT_SPEC axes, so typos fail to compile. */
export type StyleDefaultsFor<S extends ComponentName> = {
	[K in keyof SpecProps<S>]?: SpecProps<S>[K] extends readonly (infer V)[] ? V : never;
};

export interface ComponentDocFor<S extends ComponentName> {
	slug: S;
	name: string;
	group: string;
	description: string;
	importCode: string;
	usageCode: string;
	extendsAttr?: string;
	styleDefaults: StyleDefaultsFor<S>;
	props: PropDoc[];
	toc: TocEntry[];
}

/** Discriminated by `slug`: each entry is checked against its own component's spec. */
export type ComponentDocMeta = { [S in ComponentName]: ComponentDocFor<S> }[ComponentName];

export interface ComponentGroup {
	id: string;
	label: string;
	items: ComponentDocMeta[];
}

export const PACKAGE_NAME = '@fractaldesign/fractalsvelte-ui';
export const BASE_PATH = '/fractalsvelte-ui';

const CORE_ITEMS = [
	{
		slug: 'button',
		name: 'Button',
		group: 'core',
		description: 'Interactive button with variant, size, shape, and typography props styled through fractalstyler.',
		importCode: `import { Button } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Button } from '@fractaldesign/fractalsvelte-ui';
</script>

<Button variant="primary" size="h-lg" shape="modern">Save changes</Button>
<Button variant="outline" size="h-lg">Cancel</Button>
<Button variant="danger" disabled>Delete</Button>`,
		extendsAttr: 'HTMLButtonAttributes',
		styleDefaults: {
			variant: 'primary',
			size: 'h-lg',
			shape: 'modern',
			textSize: 'text-sm',
			gap: 'gap-sm'
		},
		props: [
			{ name: 'type', type: "'button' | 'submit' | 'reset'", default: "'button'", description: 'Native button type attribute.' },
			{ name: 'children', type: 'Snippet', description: 'Button label and optional leading or trailing icons.' },
			{ name: 'class', type: 'string', description: 'Additional fractalstyler utility classes merged onto the button.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'variants', text: 'Variants & disabled' },
			{ depth: 3, id: 'sizes', text: 'Sizes' },
			{ depth: 3, id: 'shapes', text: 'Shapes' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'badge',
		name: 'Badge',
		group: 'core',
		description: 'Compact inline status and category indicator with variant, size, and corner shape control.',
		importCode: `import { Badge } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Badge } from '@fractaldesign/fractalsvelte-ui';
</script>

<Badge variant="neutral">Draft</Badge>
<Badge variant="success">Published</Badge>
<Badge variant="outline" shape="mincurved">v2.0.0</Badge>`,
		extendsAttr: 'HTMLAttributes<HTMLSpanElement>',
		styleDefaults: {
			variant: 'neutral',
			size: 'h-sm',
			shape: 'round',
			textSize: 'text-xs'
		},
		props: [
			{ name: 'children', type: 'Snippet', description: 'Badge text or compact inline content.' },
			{ name: 'class', type: 'string', description: 'Additional fractalstyler classes merged onto the span.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'variants', text: 'Variants' },
			{ depth: 3, id: 'sizes', text: 'Sizes' },
			{ depth: 3, id: 'shapes', text: 'Shapes' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'card',
		name: 'Card',
		group: 'core',
		description: 'Structured surface container with optional title, description, body content, and footer snippet.',
		importCode: `import { Card } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Button, Card } from '@fractaldesign/fractalsvelte-ui';
</script>

<Card
	surface="elevated"
	shape="modern"
	title="Workspace plan"
	description="Manage seats, billing, and API limits."
>
	<p class="text-body-sm text-secondary">Active on 3 environments.</p>
	{#snippet footer()}
		<Button variant="primary" size="h-md">Upgrade</Button>
		<Button variant="ghost" size="h-md">Details</Button>
	{/snippet}
</Card>`,
		extendsAttr: 'HTMLAttributes<HTMLElement>',
		styleDefaults: {
			surface: 'elevated',
			shape: 'modern',
			pad: 'pad-lg',
			gap: 'gap-md',
			textColor: 'text-primary'
		},
		props: [
			{ name: 'title', type: 'string', description: 'Card heading rendered with .card-title.' },
			{ name: 'description', type: 'string', description: 'Supporting line rendered with .card-desc.' },
			{ name: 'footer', type: 'Snippet', description: 'Optional footer row rendered inside <footer>.' },
			{ name: 'children', type: 'Snippet', description: 'Main body content inside the card.' },
			{ name: 'class', type: 'string', description: 'Additional fractalstyler classes merged onto the section.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'surfaces', text: 'Surfaces' },
			{ depth: 3, id: 'shapes', text: 'Shapes' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'alert',
		name: 'Alert',
		group: 'core',
		description: 'Status callout with role="alert" and semantic tones across neutral, info, success, warning, and danger.',
		importCode: `import { Alert } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Alert } from '@fractaldesign/fractalsvelte-ui';
</script>

<Alert tone="info" title="Heads up">
	Your theme tokens sync automatically across light and dark modes.
</Alert>`,
		extendsAttr: 'HTMLAttributes<HTMLDivElement>',
		styleDefaults: {
			tone: 'neutral',
			shape: 'modern',
			pad: 'pad-md',
			gap: 'gap-xs',
			textSize: 'text-sm'
		},
		props: [
			{ name: 'title', type: 'string', description: 'Optional bold heading above the alert body.' },
			{ name: 'children', type: 'Snippet', description: 'Alert message content.' },
			{ name: 'class', type: 'string', description: 'Additional fractalstyler classes merged onto the alert.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'tones', text: 'Tones' },
			{ depth: 3, id: 'shapes', text: 'Shapes' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'avatar',
		name: 'Avatar',
		group: 'core',
		description: 'User image with graceful initials fallback built on bits-ui Avatar.',
		importCode: `import { Avatar } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Avatar } from '@fractaldesign/fractalsvelte-ui';
</script>

<Avatar src="/images/avatar.png" alt="Amrit" fallback="AM" size="h-lg" shape="round" />
<Avatar fallback="FD" size="h-xl" shape="modern" />`,
		styleDefaults: {
			size: 'h-lg',
			shape: 'round',
			textSize: 'text-sm'
		},
		props: [
			{ name: 'fallback', type: 'string', required: true, description: 'Initials or short label displayed while loading or when src is absent.' },
			{ name: 'src', type: 'string', description: 'Optional image URL.' },
			{ name: 'alt', type: 'string', default: "''", description: 'Alternative text for the image.' },
			{ name: 'class', type: 'string', description: 'Additional fractalstyler classes merged onto the root.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'sizes', text: 'Sizes' },
			{ depth: 3, id: 'shapes', text: 'Shapes' },
			{ depth: 3, id: 'image', text: 'Image' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'kbd',
		name: 'Kbd',
		group: 'core',
		description: 'Keyboard keycap indicator for shortcuts and command hints.',
		importCode: `import { Kbd } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Kbd } from '@fractaldesign/fractalsvelte-ui';
</script>

<div class="row ycenter gap-sm">
	<Kbd>⌘</Kbd>
	<Kbd>K</Kbd>
	<span class="text-body-sm text-secondary">Open command palette</span>
</div>`,
		extendsAttr: 'HTMLAttributes<HTMLElement>',
		styleDefaults: {
			size: 'h-sm',
			shape: 'mincurved',
			surface: 'paneled',
			textSize: 'text-xs'
		},
		props: [
			{ name: 'children', type: 'Snippet', description: 'Key glyph or label inside the <kbd> element.' },
			{ name: 'class', type: 'string', description: 'Additional fractalstyler classes merged onto the element.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'usage-example', text: 'Shortcut pairing' },
			{ depth: 3, id: 'surfaces', text: 'Surfaces' },
			{ depth: 3, id: 'sizes', text: 'Sizes' },
			{ depth: 3, id: 'shapes', text: 'Shapes' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'separator',
		name: 'Separator',
		group: 'core',
		description: 'Accessible hairline rule with horizontal and vertical orientations.',
		importCode: `import { Separator } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Separator } from '@fractaldesign/fractalsvelte-ui';
</script>

<div class="box gap-sm">
	<p class="text-body-sm">Section one</p>
	<Separator orientation="horizontal" />
	<p class="text-body-sm">Section two</p>
</div>`,
		extendsAttr: 'HTMLAttributes<HTMLDivElement>',
		styleDefaults: {
			orientation: 'horizontal'
		},
		props: [
			{ name: 'class', type: 'string', description: 'Additional fractalstyler classes merged onto the separator.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'orientations', text: 'Orientations' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'skeleton',
		name: 'Skeleton',
		group: 'core',
		description: 'Pulsing placeholder block for loading states, sized on the fractalstyler height ladder.',
		importCode: `import { Skeleton } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Skeleton } from '@fractaldesign/fractalsvelte-ui';
</script>

<div class="box gap-sm">
	<Skeleton size="h-lg" shape="modern" />
	<Skeleton size="h-md" shape="mincurved" />
</div>`,
		extendsAttr: 'HTMLAttributes<HTMLDivElement>',
		styleDefaults: {
			size: 'h-md',
			shape: 'mincurved'
		},
		props: [
			{ name: 'class', type: 'string', description: 'Additional width or layout classes (e.g. wfull, measure-sm).' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'sizes', text: 'Sizes' },
			{ depth: 3, id: 'shapes', text: 'Shapes' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'spinner',
		name: 'Spinner',
		group: 'core',
		description: 'Accessible loading indicator (role="status") powered by @fractaldesign/icons.',
		importCode: `import { Spinner } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Spinner } from '@fractaldesign/fractalsvelte-ui';
</script>

<Spinner size="h-md" label="Loading results" />`,
		extendsAttr: 'HTMLAttributes<HTMLSpanElement>',
		styleDefaults: {
			size: 'h-md'
		},
		props: [
			{ name: 'label', type: 'string', default: "'Loading'", description: 'Accessible aria-label announced for screen readers.' },
			{ name: 'class', type: 'string', description: 'Additional fractalstyler classes merged onto the spinner.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'sizes', text: 'Sizes' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'progress',
		name: 'Progress',
		group: 'core',
		description: 'Native <progress> bar styled with fractalstyler thickness and corner shape props.',
		importCode: `import { Progress } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Progress } from '@fractaldesign/fractalsvelte-ui';

	let progress = $state(60);
</script>

<Progress value={progress} max={100} label="Upload progress" size="h-sm" shape="round" />`,
		extendsAttr: 'HTMLProgressAttributes',
		styleDefaults: {
			size: 'h-xs',
			shape: 'round'
		},
		props: [
			{ name: 'label', type: 'string', required: true, description: 'Accessible aria-label describing what is progressing.' },
			{ name: 'value', type: 'number', default: '0', description: 'Current progress value between 0 and max.' },
			{ name: 'max', type: 'number', default: '100', description: 'Maximum progress value.' },
			{ name: 'class', type: 'string', description: 'Additional fractalstyler classes merged onto <progress>.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'interactive', text: 'Interactive' },
			{ depth: 3, id: 'sizes', text: 'Sizes' },
			{ depth: 3, id: 'shapes', text: 'Shapes' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'meter',
		name: 'Meter',
		group: 'core',
		description: 'Native <meter> scalar gauge with low, high, and optimum thresholds.',
		importCode: `import { Meter } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { Meter } from '@fractaldesign/fractalsvelte-ui';
</script>

<Meter label="Storage used" value={30} low={25} high={80} optimum={20} />
<Meter label="Battery" value={85} low={20} high={80} optimum={100} />`,
		extendsAttr: 'HTMLAttributes<HTMLElement>',
		styleDefaults: {
			size: 'h-xs',
			shape: 'round'
		},
		props: [
			{ name: 'value', type: 'number', required: true, description: 'Current numeric reading.' },
			{ name: 'label', type: 'string', required: true, description: 'Accessible aria-label for the gauge.' },
			{ name: 'min', type: 'number', default: '0', description: 'Lower bound of the measured range.' },
			{ name: 'max', type: 'number', default: '100', description: 'Upper bound of the measured range.' },
			{ name: 'low', type: 'number', description: 'Upper bound of the low range.' },
			{ name: 'high', type: 'number', description: 'Lower bound of the high range.' },
			{ name: 'optimum', type: 'number', description: 'Ideal value within the range.' },
			{ name: 'class', type: 'string', description: 'Additional fractalstyler classes merged onto <meter>.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'thresholds', text: 'Thresholds' },
			{ depth: 3, id: 'sizes', text: 'Sizes' },
			{ depth: 3, id: 'shapes', text: 'Shapes' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	},
	{
		slug: 'aspect-ratio',
		name: 'AspectRatio',
		group: 'core',
		description: 'Responsive aspect-ratio frame supporting 16-9, 4-3, and 1-1 proportions with surface and shape props.',
		importCode: `import { AspectRatio } from '@fractaldesign/fractalsvelte-ui';`,
		usageCode: `<script lang="ts">
	import { AspectRatio } from '@fractaldesign/fractalsvelte-ui';
</script>

<div class="measure-sm">
	<AspectRatio ratio="16-9" surface="outlined" shape="mincurved">
		<span class="text-body-sm text-secondary">16:9 frame</span>
	</AspectRatio>
</div>`,
		extendsAttr: 'HTMLAttributes<HTMLDivElement>',
		styleDefaults: {
			surface: 'outlined',
			shape: 'mincurved'
		},
		props: [
			{ name: 'ratio', type: "'16-9' | '4-3' | '1-1'", default: "'16-9'", description: 'Aspect ratio frame class applied to the wrapper.' },
			{ name: 'children', type: 'Snippet', description: 'Media or content rendered inside the frame.' },
			{ name: 'class', type: 'string', description: 'Additional fractalstyler classes merged onto the container.' }
		],
		toc: [
			{ depth: 2, id: 'preview', text: 'Preview' },
			{ depth: 3, id: 'ratios', text: 'Ratios' },
			{ depth: 3, id: 'surfaces', text: 'Surfaces' },
			{ depth: 3, id: 'shapes', text: 'Shapes' },
			{ depth: 2, id: 'usage', text: 'Usage' },
			{ depth: 2, id: 'styling-props', text: 'Styling props' },
			{ depth: 2, id: 'props', text: 'Props' }
		]
	}
] satisfies ComponentDocMeta[];

/** Slugs that have a doc page. Grows as each component group is documented. */
export type DocumentedSlug = (typeof CORE_ITEMS)[number]['slug'];

export const COMPONENT_GROUPS: ComponentGroup[] = [
	{
		id: 'core',
		label: 'Core',
		items: CORE_ITEMS
	}
];

export const ALL_COMPONENTS: ComponentDocMeta[] = COMPONENT_GROUPS.flatMap((g) => g.items);

export const NAV_GROUPS = COMPONENT_GROUPS.map((g) => ({
	id: g.id,
	label: g.label,
	links: g.items.map((item) => ({ name: item.name, slug: item.slug }))
}));

export const OVERVIEW_TOC: TocEntry[] = [
	{ depth: 2, id: 'setup', text: 'Set Up' },
	{ depth: 2, id: 'components', text: 'Components' }
];

export function findComponent(slug: string): ComponentDocMeta | undefined {
	return ALL_COMPONENTS.find((c) => c.slug === slug);
}

/** Like findComponent, for slugs known at compile time to have a doc page. */
export function getComponent(slug: DocumentedSlug): ComponentDocMeta {
	const meta = findComponent(slug);
	if (!meta) throw new Error(`No fractalsvelte-ui doc entry for "${slug}"`);
	return meta;
}

export function stylePropsOf(slug: ComponentName): { key: StylePropKey; values: readonly string[]; defaultValue?: string }[] {
	const meta = findComponent(slug);
	const spec = COMPONENT_SPEC[slug].props as Record<string, readonly string[] | undefined>;
	return Object.entries(spec)
		.filter((entry): entry is [string, readonly string[]] => Array.isArray(entry[1]) && entry[1].length > 0)
		.map(([key, values]) => ({
			key: key as StylePropKey,
			values,
			defaultValue: (meta?.styleDefaults as Partial<Record<StylePropKey, string>> | undefined)?.[key as StylePropKey]
		}));
}

export function prevNextOf(slug: string): { previous?: ComponentDocMeta; next?: ComponentDocMeta } {
	const idx = ALL_COMPONENTS.findIndex((c) => c.slug === slug);
	if (idx === -1) return {};
	return {
		previous: idx > 0 ? ALL_COMPONENTS[idx - 1] : undefined,
		next: idx < ALL_COMPONENTS.length - 1 ? ALL_COMPONENTS[idx + 1] : undefined
	};
}

export function seoForComponent(slug: DocumentedSlug): Seo {
	const meta = getComponent(slug);
	const seo: Seo = {
		title: `${meta.name} — Fractalsvelte UI`,
		description: meta.description,
		path: `${BASE_PATH}/${meta.slug}`,
		imageAlt: `${meta.name} component documentation for @fractaldesign/fractalsvelte-ui`,
		type: 'article',
		breadcrumbs: [
			{ name: 'Home', path: '/' },
			{ name: 'Fractalsvelte UI', path: BASE_PATH },
			{ name: meta.name, path: `${BASE_PATH}/${meta.slug}` }
		]
	};
	seo.jsonLd = [techArticle(seo, softwareId(BASE_PATH))];
	return seo;
}

export const OVERVIEW_SEO: Seo = {
	title: 'Fractalsvelte UI — Svelte 5 Components',
	description: 'Accessible Svelte 5 UI components built on bits-ui and styled exclusively with fractalstyler.',
	path: BASE_PATH,
	imageAlt: 'Fractalsvelte UI component library overview',
	breadcrumbs: [
		{ name: 'Home', path: '/' },
		{ name: 'Fractalsvelte UI', path: BASE_PATH }
	],
	jsonLd: [
		{
			'@type': 'CollectionPage',
			name: 'Fractalsvelte UI components',
			url: absolute(BASE_PATH),
			about: { '@id': softwareId(BASE_PATH) },
			mainEntity: itemList(ALL_COMPONENTS.map((c) => ({ name: c.name, path: `${BASE_PATH}/${c.slug}` })))
		}
	]
};
