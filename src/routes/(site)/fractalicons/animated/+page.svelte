<script lang="ts">
	import { Code } from '@fractaldesign/pop-svelte';
	import { FAMILIES } from '#lib/animated/catalog.js';
	import CodeBlock from '#lib/components/CodeBlock.svelte';

	const installCode = `pnpm add @fractaldesign/icons-animated`;
	const importCode = `import { Heart } from '@fractaldesign/icons-animated/phosphor';`;
	const usageCode = `<Heart template="draw" size={32} />`;
</script>

<svelte:head>
	<title>Animated Icons · Fractalsvelte</title>
</svelte:head>

<section class="content-section narrow-half">
	<header class="page-header">
		<h1 class="page-title">Animated Icons</h1>
		<p class="page-desc text-secondary lh16">
			Over 4,000 animated icons across 5 families, with 22
			animation templates.
		</p>
	</header>
	<!--do not edit "class=sitedocs" do not add to it don't touch it-->
	<article class="sitedocs">
		<p>
			Animated icons for Sveltekit - 4,232 icons from Phosphor, Remix, Flowbite, Heroicons and Ionicons, each one a component, each one animated by one of 22 templates. The animation is the browser's Web Animations API: no animation library, no keyframes to write.
		</p>
		<div class="box doc-element">
		<CodeBlock title="Install" code={installCode} lang="shell" />
		<CodeBlock title="Import" code={importCode} lang="svelte" />
		<CodeBlock title="Usage" code={usageCode} lang="svelte" />
		</div>
		<div class="scroll-x border radius-sm doc-element">
			<table class="wfull text-md">
				<thead>
					<tr>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Import</th>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Variants</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							@fractaldesign/icons-animated/phosphor (1512)
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`regular`, `light`, `fill`
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							@fractaldesign/icons-animated/remix (1437)
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`line`, `fill`
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							@fractaldesign/icons-animated/flowbite (444)
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`outline`, `solid`
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							@fractaldesign/icons-animated/hero (324)
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`outline`, `solid`
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							@fractaldesign/icons-animated/ion (515)
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`outline`, `filled`
						</td>
					</tr>
				</tbody>
			</table>
		</div>
		<h2>Props</h2>
		<div class="scroll-x border radius-sm doc-element">
			<table class="wfull text-md">
				<thead>
					<tr>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Prop</th>
						<th class="px-md py-sm bb ta-l text-primary weight-600">Default</th>
						<th class="px-md py-sm bb ta-l text-primary weight-600"></th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							`template`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`'draw'`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							One of the 22 templates (`draw`, `pop`, `spin`, `tada`, `wave`, …).
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							`variant`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							the set's default
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							Which cut of the icon.
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							`trigger`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`'hover'`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`hover`, `mount`, or `controlled` (you drive it with `active`).
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							`active`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`false`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							With `trigger="controlled"`, animate while true.
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							`loop`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`false`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							Repeat forever.
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							`speed`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`1`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							A multiplier: 2 is twice as fast.
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							`easing`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							the template's own
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							Any CSS easing string.
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							`size`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							`24`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							Pixels.
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							`label`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							none
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							The accessible name. Without one the icon is hidden from assistive technology.
						</td>
					</tr>
					<tr>
						<td class="px-md py-sm bb-sub ta-l">
							`color`
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							inherited
						</td>
						<td class="px-md py-sm bb-sub ta-l">
							Any CSS colour.
						</td>
					</tr>
				</tbody>
			</table>
		</div>
		<ul>
			<li>
				<em>AnimatedIcon</em>, <em>TEMPLATES</em>, <em>TEMPLATE_IDS</em>, <em>getTemplate</em> and <em>clearProps</em> are exported from the package root, so you can animate an SVG of your own. See <a href="/fractalicons/animated/docs/21-guide-custom-svg">Custom SVG Icons</a>.
			</li>
			<li>
				An icon from <em>@fractaldesign/icons</em> can be passed to AnimatedIcon with its icon prop.
			</li>
			<li>
				Templates that need a stroke (draw, trace, march, native-draw) fall back or do nothing on fill-only icons. See <a href="/fractalicons/animated/docs/16-templates-catalog">Templates Catalog</a>.
			</li>
			<li>
				When the system asks for reduced motion, new animations don't start and icons stay in their resting state. An animation that is already running keeps going until it ends or is stopped.
			</li>
		</ul>
		<h2>License</h2>
		<p>
			Each iconset keeps its own license. See <a href="/fractalicons/animated/docs/05-license">License.</a>
		</p>
		<a class="btn" data-variant="primary" data-size="md" data-shape="modern" href="/fractalicons/animated/docs/01-introduction">Get Started</a>
	</article>

</section>
