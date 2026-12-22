<script lang="ts">
	import { families, toExportName, licenses } from '#lib/icons/catalog.js';
	import CodeBlock from '#lib/components/CodeBlock.svelte';

	const install = `pnpm add @fractaldesign/icons`;

	const use = `import { Icon } from '@fractaldesign/icons';
import { luActivity } from '@fractaldesign/icons/lucide';

<Icon icon={luActivity} size={24} />`;

	const quickStart = `<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luActivity } from '@fractaldesign/icons/lucide';
	import { maaLoadingLoop } from '@fractaldesign/icons/materialanim';
<\/script>

<!-- defaults to 1em, follows font-size and color -->
<Icon icon={luActivity} />

<!-- number = px, string passes through -->
<Icon icon={luActivity} size={24} />
<Icon icon={luActivity} size="1.5rem" />

<!-- accessible: role="img" + <title> -->
<Icon icon={luActivity} title="Activity" />

<!-- any standard SVG attribute is forwarded -->
<Icon icon={luActivity} size={32} class="text-blue-500" />

<!-- animated icon: choose when it plays -->
<Icon icon={maaLoadingLoop} size={32} trigger="hover" />`;

	// One upstream file name per family — both export names are derived from it.
	const samples: Record<string, string> = {
		anticons: 'account-book',
		boxregular: 'abacus',
		boxsolid: 'adjust',
		circum: 'coffee-cup',
		coreui: 'speedometer',
		cssgg: 'abstract',
		famicons: 'flame-outline',
		feathericons: 'activity',
		flowbite: 'add-column-after',
		flowbitesolid: 'add-column-after',
		fontawesome: 'address-book',
		fontawesomesolid: 'heart',
		heroicons: 'academic-cap',
		heroiconsfill: 'academic-cap',
		iconoir: 'accessibility-sign',
		iconoirfill: 'adobe-after-effects',
		ionicons: 'accessibility',
		ioniconsfill: 'accessibility',
		keylineduo: 'heart',
		keylinefill: 'heart',
		keylinesharp: 'heart',
		keylinestroke: 'heart',
		lucide: 'activity',
		materialanim: 'loading-loop',
		octicons: 'alert-16',
		phosphor: 'acorn',
		phosphorfill: 'acorn-fill',
		phosphorlight: 'acorn-light',
		remix: 'fire-line',
		remixfill: 'fire-fill',
		simple: 'github',
		simpleline: 'action-redo',
		tabler: 'bell',
		tablerfill: 'accessible'
	};

	const rows = families.map((family) => {
		const sample = samples[family.id] ?? 'activity';
		return {
			...family,
			primary: toExportName(family.prefix, sample),
			alias: toExportName(family.id, sample)
		};
	});

	const total = rows.reduce((sum, family) => sum + family.count, 0);

	type PropRow = {
		name: string;
		type: string;
		values?: string[];
		fallback: string;
		body: string;
	};

	const props: PropRow[] = [
		{
			name: 'icon',
			type: 'IconData',
			fallback: 'required',
			body: 'The icon data object imported from any family.'
		},
		{
			name: 'size',
			type: 'number | string',
			fallback: `'1em'`,
			body: 'Numbers are px (24 → 24px); strings pass through (1.5rem). The 1em default makes icons scale with font-size.'
		},
		{
			name: 'title',
			type: 'string',
			fallback: 'undefined',
			body: 'Accessible label for screen readers. Sets role="img", aria-labelledby and a <title>.'
		},
		{
			name: 'decorative',
			type: 'boolean',
			fallback: '!title',
			body: 'Adds aria-hidden="true". Automatically false when a title is provided.'
		},
		{
			name: '...rest',
			type: 'SVGAttributes',
			fallback: '{}',
			body: 'Standard SVG attributes — class, style, stroke, fill, transform, data attributes, event handlers — forwarded to the <svg>.'
		}
	];

	const styling = `<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luHeart, luSettings, luBell } from '@fractaldesign/icons/lucide';

	let ringing = $state(false);
<\/script>

<!-- 1. Recolor on hover — nothing but currentColor -->
<button class="like"><Icon icon={luHeart} /> Like</button>

<!-- 2. Scale + spin the icon when the BUTTON is hovered -->
<button class="settings"><Icon icon={luSettings} /> Settings</button>

<!-- 3. Animate on click via a toggled state class -->
<button class="bell" class:ringing onclick={() => (ringing = !ringing)}>
	<Icon icon={luBell} />
	{ringing ? 'Ring!' : 'Notify'}
</button>

<style>
	button :global(.fractalicon) {
		transition: transform 0.2s ease, color 0.2s ease;
	}

	.like:hover { color: crimson; }

	.settings:hover :global(.fractalicon) {
		transform: scale(1.3) rotate(45deg);
		color: #2563eb;
	}

	.bell.ringing :global(.fractalicon) {
		transform: rotate(360deg);
		color: #d97706;
	}
</style>`;

	const asData = `<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luSun, luMoon } from '@fractaldesign/icons/lucide';

	let dark = $state(false);
	const current = $derived(dark ? luMoon : luSun);
<\/script>

<button onclick={() => (dark = !dark)}>
	<Icon icon={current} />
	{dark ? 'Dark' : 'Light'}
</button>`;

	const gallery = `<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import * as lucide from '@fractaldesign/icons/lucide';

	// dedupe the prefix/alias pairs, keep the shorter name
	const entries = (() => {
		const byRef = new Map<unknown, string>();
		for (const [name, data] of Object.entries(lucide)) {
			const prev = byRef.get(data);
			if (!prev || name.length < prev.length) byRef.set(data, name);
		}
		return [...byRef].map(([data, name]) => ({ name, data }));
	})();
<\/script>

{#each entries as { name, data } (name)}
	<Icon icon={data} title={name} />
{/each}`;

	const iconData = `export interface IconData {
	name: string;    // e.g. "activity"
	set: string;     // e.g. "lucide"
	viewBox: string; // e.g. "0 0 24 24"
	body: string;    // inner SVG markup, colors normalized to currentColor
}`;

	const types = `import type {
	IconData,
	IconSize,
	AnimationTrigger
} from '@fractaldesign/icons';`;

</script>

<section class="content-section narrow-half">
	<header class="page-header">
		<h1 class="page-title">Icons</h1>
		<p class="page-desc text-secondary lh16 font-mono">
			{total.toLocaleString()} icons. {rows.length} iconsets. Tree-shakeable.
		</p>
	</header>

	<article class="box sitedocs gap-bs">
		<p>
			A comprehensive, tree-shakeable icon library for Sveltekit, featuring {total.toLocaleString()}
			icons across {rows.length} popular open-source icon families with short, ergonomic import prefixes.
		</p>
		<div class="box gap-bs">
			<CodeBlock title="Install" code={install} lang="shell" />
			<CodeBlock title="Use" code={use} lang="svelte" />
			<CodeBlock title="src/routes/+page.svelte" code={quickStart} lang="svelte" />
		</div>
		<h2>Families and Aliases</h2>
		<p>
			Every icon is exported under two names, both pointing at the same <code>IconData</code>
			object: a short prefix name and an explicit full-name alias. Use whichever reads better in your
			codebase — they are interchangeable.
		</p>
		<div class="scroll-x border radius-sm">
			<table class="wfull text-md">
				<thead>
					<tr>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Family</th>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Prefix</th>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Icons</th>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Exports</th>
					</tr>
				</thead>
				<tbody>
					{#each rows as family (family.id)}
						<tr>
							<td class="px-md py-sm bb-sub ta-l">
								<div class="box gap-sm">
									<a class="link-plain" href="/fractalicons/icons/{family.id}">{family.label}</a>
									<code class="text-body-sm text-muted">@fractaldesign/icons/{family.id}</code>
								</div>
							</td>
							<td class="px-md py-sm bb-sub ta-l">
								<code class="text-primary">{family.prefix}</code>
							</td>
							<td class="px-md py-sm bb-sub ta-l">
								<span class="text-secondary">{family.count.toLocaleString()}</span>
							</td>
							<td class="px-md py-sm bb-sub ta-l">
								<div class="box gap-sm">
									<code class="text-primary">{family.primary}</code>
									<code class="text-muted">{family.alias}</code>
								</div>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p>
			Names are camelCased from the upstream file name. An icon whose name starts with a digit
			gets an <em>icon</em> prefix, so a <em>24-hours</em> file becomes
			<em>re24HoursLine</em>. Counts are per family and do not include the alias copy.
		</p>
		<h2>Props</h2>
		<p>The component has four props plus full SVG attribute passthrough.</p>
		<div class="scroll-x border radius-sm">
			<table class="wfull text-md">
				<thead>
					<tr>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Prop</th>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Type</th>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Default</th>
					</tr>
				</thead>
				<tbody>
					{#each props as prop (prop.name)}
						<tr>
							<td class="px-md py-sm bb-sub ta-l">
								<code class="text-primary weight-500">{prop.name}</code>
							</td>
							<td class="px-md py-sm bb-sub ta-l">
								<div class="box gap-sm">
									<code class="text-secondary">{prop.type}</code>
									{#if prop.values}
										<div class="row gap-sm wrap">
											{#each prop.values as value (value)}
												<code class="chip text-muted">{value}</code>
											{/each}
										</div>
									{/if}
									<span class="text-body-sm text-secondary lh16">{prop.body}</span>
								</div>
							</td>
							<td class="px-md py-sm bb-sub ta-l">
								<code class="text-muted">{prop.fallback}</code>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<CodeBlock title="Exported types" code={types} lang="ts" />
		<h2>Styling and Animation</h2>
		<p>
			Icons are unstyled SVG primitives, so color, size and motion come from CSS — including
			reacting to a parent element like a button.
		</p>
		<ul>
			<li>
				Color is automatic. Every icon paints with <em>currentColor</em>,
				both fill and stroke, so it inherits the surrounding text color. Change <em>color</em> anywhere
				up the tree and the icon follows.
			</li>
			<li>
				A <em>.fractalicon</em> class sits on every icon's SVG, plus <em>part="icon"</em> for shadow-DOM <em>::part()</em> styling. Easy targetting without the <em>:global</em> gymnastics.
			</li>
		</ul>
		<CodeBlock title="Styling from the parent" code={styling} lang="svelte" />
		<h2>Advanced Usage</h2>
		<p>
			Store icons in variables, arrays, maps or props and render them dynamically.
		</p>
		<CodeBlock title="Dynamic icon" code={asData} lang="svelte" />
		<h2>Licenses</h2>
		<p>
			The wrapping code, Svelte components and generation tooling are
			<a
				class="link"
				href="https://opensource.org/licenses/MIT"
				target="_blank"
				rel="noreferrer">MIT licensed</a
			>. Every icon set stays under its own upstream license — retain the relevant attribution
			when redistributing.
		</p>
		<div class="scroll-x border radius-sm">
			<table class="wfull text-md">
				<thead>
					<tr>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Family</th>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Author</th>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Repository</th>
					</tr>
				</thead>
				<tbody>
					{#each licenses as entry (entry.family)}
						<tr>
							<td class="px-md py-sm bb-sub ta-l">
								<span class="text-primary weight-500">{entry.family}</span>
							</td>
							<td class="px-md py-sm bb-sub ta-l">
								<div class="box gap-sm">
									<span class="text-secondary">{entry.author}</span>
									<span class="text-body-sm text-muted">{entry.license}</span>
								</div>
							</td>
							<td class="px-md py-sm bb-sub ta-l">
								<a class="link text-body-sm" href={entry.href} target="_blank" rel="noreferrer"
									>License file</a
								>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p>
			<strong>Simple Icons</strong> — the icon files are CC0, but the brands
			they depict are trademarks of their respective owners. Use them to refer to the brand, not to
			imply endorsement.
		</p>
	</article>
</section>
