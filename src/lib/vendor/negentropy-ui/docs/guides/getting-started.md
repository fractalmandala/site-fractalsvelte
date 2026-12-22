<script lang="ts">
  import { Section, CodeBlock } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ButtonTones from "../../demos/getting-started/button-tones.svelte"
  import buttonTonesRaw from "../../demos/getting-started/button-tones.svelte?raw"
  import SwitchControlled from "../../demos/getting-started/switch-controlled.svelte"
  import switchControlledRaw from "../../demos/getting-started/switch-controlled.svelte?raw"

  const npmInstallCode = `# in your own Svelte 5 / SvelteKit app
npm install @fractaldesign/negentropy-ui @fractaldesign/fractalstyler`

  const npmCssCode = `/* src/app.css, or your root layout — once, in this order */
@import "@fractaldesign/fractalstyler/styles";          /* the system */
@import "@fractaldesign/negentropy-ui/theme.css";        /* Negentropy's palette, radii and fonts */
@import "@fractaldesign/negentropy-ui/fractalstyler.css"; /* component parts: states, motion, placement */`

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
| Svelte | `5.40` | peer dependency; runes: `$props`, `$state`, `$bindable` |
| Fractalstyler | `2.2` | the classes and roles every component is styled with |
| Node.js | `20.19+ / 22.12+` | Vite 8, to build your app (and this docs site) |
| pnpm | `10+` | only to work on this repo |

There is no Tailwind and no CSS build step.

</Section>

<Section id="installation" title="Installation">

To use Negentropy UI in your own Svelte 5 or SvelteKit app, install it from npm
with Fractalstyler. `svelte ^5` is a peer dependency; the ui-sdk pair, `clsx` and
Fractalstyler come in as dependencies. Your app imports Fractalstyler's
stylesheet itself, so install it alongside: strict installers such as pnpm do
not expose a dependency's dependencies to your app.

<CodeBlock code={npmInstallCode} lang="bash" />

Import the three stylesheets once, in this order. `fractalstyler.css` resets
native button and input paint and styles the ui-sdk states, so it goes last.
Then import a component from its subpath (or the root entry).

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
