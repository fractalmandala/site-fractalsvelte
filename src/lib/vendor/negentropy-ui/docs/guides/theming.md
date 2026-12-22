<script lang="ts">
  import { Section, CodeBlock } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ThemingThemeAware from "../../demos/theming/theme-aware.svelte"
  import themingThemeAwareRaw from "../../demos/theming/theme-aware.svelte?raw"

  const importCode = `@import "@fractaldesign/fractalstyler/styles";          /* the system */
@import "@fractaldesign/negentropy-ui/theme.css";        /* Negentropy's palette, radii and fonts */
@import "@fractaldesign/negentropy-ui/fractalstyler.css"; /* component parts: states, motion, placement */`

  const mappingCode = `/* theme.css — one palette (--n-*) fills Fractalstyler's roles */
:root,
[data-mode="light"],
[data-mode="dark"] {
  --bg: var(--n-bg);
  --bg-surface: var(--n-surface);
  --bg-panel: var(--n-elevated);
  --border: var(--n-line);
  --text-primary: var(--n-fg);
  --theme-color: var(--n-accent);
  --ring: var(--n-ring);
  /* …the rest of the roles, radii and fonts… */
}`

  const modeCode = `/* Light is the default. data-mode="dark" flips the same palette. */
:root {
  --n-bg: #ffffff;
  --n-fg: #18181b;
  --n-accent: #20c200;
  color-scheme: light;
}
[data-mode="dark"] {
  --n-bg: #0a0a0b;
  --n-fg: #ededf0;
  --n-accent: #3ecf8e;
  color-scheme: dark;
}`

  const toggleCode = `// Fractalstyler's mode switch: one attribute on <html>, or on any container.
document.documentElement.dataset.mode = "dark" // or "light"`

  const recolorCode = `/* your-app.css, loaded after theme.css — override the palette for both
   modes; every role that reads it follows. */
:root {
  --n-accent: #6a48f0;
  --n-accent-hover: #5a3ad6;
  --n-accent-fg: #ffffff;
  --n-ring: #6a48f0;
}
[data-mode="dark"] {
  --n-accent: #7c5cff;
  --n-accent-hover: #9277ff;
  --n-accent-fg: #ffffff;
  --n-ring: #7c5cff;
}`

  const stateCode = `/* your-app.css, after the three imports — ui-sdk writes each part's
   data-slot and its state attributes; select on them, not on JS. */
[data-slot="switch"][data-checked] { background-color: var(--success); }
[data-slot="button"][data-pending] { cursor: wait; }`
</script>

<Section id="overview" title="How the theme works">

Negentropy styles with [Fractalstyler](https://www.npmjs.com/package/@fractaldesign/fractalstyler)
classes. There is no Tailwind and no CSS build step. Components never hardcode a
colour: they use Fractalstyler's roles, such as `--bg-surface`, `--text-primary`,
`--border` and `--theme-color`. `theme.css` defines Negentropy's own palette as
variables prefixed `--n-` and fills every role from it, so changing one palette
variable changes every component that uses it.

Import the three stylesheets once, in this order, in your root layout or app CSS:

<CodeBlock code={importCode} lang="css" />

<CodeBlock code={mappingCode} lang="css" />

</Section>

<Section id="tokens" title="The tokens">

These are the real values from `theme.css`. In your own markup, use the
Fractalstyler class or role, not the hex.

| Palette token | Fractalstyler roles it fills | Light | Dark |
| --- | --- | --- | --- |
| `--n-bg` | `--bg` | `#ffffff` | `#0a0a0b` |
| `--n-surface` | `--bg-surface`, `--bg-overlay`, `--bg-input` | `#ffffff` | `#121214` |
| `--n-elevated` | `--bg-panel`, `--bg-button-secondary` | `#f4f4f6` | `#1a1a1e` |
| `--n-line` | `--border`, `--border-subtle`, `--bg-button-secondary-hover` | `#f1f1f3` | `#26262b` |
| `--n-line-strong` | `--border-strong`, `--bg-button-secondary-active` | `#cfcfd6` | `#3a3a41` |
| `--n-fg` | `--text-primary`, `--on-button-secondary` | `#18181b` | `#ededf0` |
| `--n-muted` | `--text-secondary`, `--text-muted` | `#7d7d7f` | `#9b9ba3` |
| `--n-faint` | `--text-faint` | `#8a8a93` | `#6b6b73` |
| `--n-accent` | `--theme-color`, `--bg-button` | `#20c200` | `#3ecf8e` |
| `--n-accent-hover` | `--bg-button-hover`, `--bg-button-active`, `--theme-color-up`, `--theme-color-down` | `#25990e` | `#57dca0` |
| `--n-accent-fg` | `--on-button`, `--on-theme` | `#ffffff` | `#04150d` |
| `--n-accent-soft` | the soft button tone | `#e3f5ec` | `#10261c` |
| `--n-ring` | `--ring` | `#0f9d63` | `#3ecf8e` |
| `--n-danger` | `--danger` | `#d64550` | `#f0616d` |
| `--n-danger-fg` | `--on-danger` | `#ffffff` | `#1a0608` |
| `--n-success` | `--success` | `#0f9d63` | `#3ecf8e` |
| `--n-warning` | `--warning` | `#b9821a` | `#e8b339` |
| `--n-scrim` | `--scrim` | `rgb(0 0 0 / 0.5)` | `rgb(0 0 0 / 0.6)` |

`theme.css` also writes Negentropy's radii onto Fractalstyler's ladder
(`--radius-xs` 4px to `--radius-lg` 16px) and sets `--font-sans` to Inter and
`--font-mono` to JetBrains Mono.

</Section>

<Section id="themes" title="Light and dark">

Light is the default, on `:root`. Setting `data-mode="dark"` on the html element,
or on any container, flips every palette variable at once. This is Fractalstyler's
own mode switch; `data-theme` is a named Fractalstyler palette and is not used for
mode here.

<CodeBlock code={modeCode} lang="css" />

<DemoShow
  title="Theme-aware components"
  description="Button, Switch and Progress all read the same roles. Switch the mode and they re-colour together."
  source={themingThemeAwareRaw}
  component={ThemingThemeAware}
/>

<CodeBlock code={toggleCode} lang="ts" />

</Section>

<Section id="customization" title="Customizing">

To rebrand, override the accent variables for both modes in your own stylesheet,
loaded after `theme.css`. Every accent surface, focus ring and selected state
follows.

<CodeBlock code={recolorCode} lang="css" />

ui-sdk writes each part's `data-slot` (`<component>-<part>`) and its state
attributes (`data-checked`, `data-disabled`, `data-pending` …). To change one
state's look, add a matching selector in your CSS after the three imports. You
never need to touch component internals.

<CodeBlock code={stateCode} lang="css" />

</Section>
