<script lang="ts">
  import { Section, CodeBlock } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ButtonTones from "../../demos/getting-started/button-tones.svelte"
  import buttonTonesRaw from "../../demos/getting-started/button-tones.svelte?raw"
  import SwitchControlled from "../../demos/getting-started/switch-controlled.svelte"
  import switchControlledRaw from "../../demos/getting-started/switch-controlled.svelte?raw"

  const npmInstallCode = `# in your own SvelteKit + Tailwind v4 app
npm install @fractaldesign/negentropy-ui`

  const npmCssCode = `/* src/app.css — processed by Tailwind v4 */
@import "tailwindcss";
@import "@fractaldesign/negentropy-ui/theme.css";
@source "../node_modules/@fractaldesign/negentropy-ui/dist";`

  const npmUseCode = `<script lang="ts">
  import { Button } from "@fractaldesign/negentropy-ui/button"
<\/script>

<Button tone="solid">Ship it</Button>`
</script>

<Section id="overview" title="Overview">

Negentropy UI is a complete SvelteKit component library powered by the Vercel
`ui-sdk`. The ui-sdk supplies the behavior — keyboard navigation, focus
management, selection, dismissal and the ARIA they need — and Negentropy adds a
token-driven theme on top. Wrappers never reimplement behavior; they forward
every prop to the ui-sdk part and add classes and variant props.

A component and its documentation are one. No component is done until its docs
page is real, complete and renders — a script gate enforces that on every
build. The pages you are reading are the proof.

</Section>

<Section id="requirements" title="Requirements">

| Tool | Minimum | Why |
| --- | --- | --- |
| Node.js | `20.19+ / 22.12+` | Vite 7 runtime |
| pnpm | `10+` | workspace install and scripts |
| Svelte | `5` | runes: `$props`, `$state`, `$bindable` |
| SvelteKit | `2` | routing and prerender for the docs |
| Tailwind CSS | `4` | the `@theme inline` token mapping |

</Section>

<Section id="installation" title="Installation">

To use Negentropy UI in your own SvelteKit + Tailwind v4 app, install it from
npm. `svelte ^5` is a peer dependency; the ui-sdk pair and the two class-merging
helpers, `clsx` and `tailwind-merge`, come in as dependencies. There are no
other runtime dependencies.

<CodeBlock code={npmInstallCode} lang="bash" />

Import the theme and scan the package in your Tailwind-processed CSS so its
utility classes are generated, then import a component from its subpath (or the
root entry).

<CodeBlock code={npmCssCode} lang="css" />

<CodeBlock code={npmUseCode} lang="svelte" />

</Section>

<Section id="first-component" title="Your first component">

In this package, import a wrapper from `#lib/components/<slug>` and compose it;
in your own app, import the same wrapper from
`@fractaldesign/negentropy-ui/<slug>`. Here is a Button in three tones.

<DemoShow
  title="Button"
  description="Import from #lib/components/button and render. Tones are a wrapper prop; behavior comes from ui-sdk."
  source={buttonTonesRaw}
  component={ButtonTones}
/>

Controlled state uses Svelte 5 runes. Bind `checked` with `bind:` and the
wrapper chains the two-way binding through to the ui-sdk part.

<DemoShow
  title="Controlled Switch"
  description="bind:checked keeps the parent state and the component in sync."
  source={switchControlledRaw}
  component={SwitchControlled}
/>

</Section>

<Section id="next-steps" title="Next steps">

- [Theming](/negentropy-ui/docs/theming) — the semantic tokens behind every
  component, dark and light, and how to recolor the whole library.
- [Usage patterns](/negentropy-ui/docs/patterns) — parts, class merging, render and
  children snippets, controlled state and data attributes.
- [Browse components](/negentropy-ui/button) — every component page has
  installation, usage, demos, variants, API and accessibility.

</Section>
