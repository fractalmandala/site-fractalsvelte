<script lang="ts">
  import { Section, CodeBlock } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import ThemingThemeAware from "../../demos/theming/theme-aware.svelte"
  import themingThemeAwareRaw from "../../demos/theming/theme-aware.svelte?raw"

  const mappingCode = `/* src/app.css — semantic utilities map to CSS variables */
@theme inline {
  --color-bg: var(--n-bg);
  --color-surface: var(--n-surface);
  --color-fg: var(--n-fg);
  --color-accent: var(--n-accent);
  --color-ring: var(--n-ring);
  /* …the rest of the tokens… */
}`

  const themeCode = `/* Dark is the default. Light flips the same variables. */
:root, [data-theme="dark"] {
  --n-bg: #0a0a0b;
  --n-fg: #ededf0;
  --n-accent: #3ecf8e;
  color-scheme: dark;
}
[data-theme="light"] {
  --n-bg: #fbfbfc;
  --n-fg: #18181b;
  --n-accent: #0f9d63;
  color-scheme: light;
}`

  const toggleCode = `// The docs layout flips the theme with one attribute.
document.documentElement.dataset.theme = "light" // or "dark"`

  const recolorCode = `/* your-app.css — override a token; every component follows.
   Set it for both themes so the mapping stays consistent. */
:root, [data-theme="dark"] {
  --n-accent: #7c5cff;
  --n-accent-hover: #9277ff;
  --n-accent-fg: #ffffff;
  --n-ring: #7c5cff;
}
[data-theme="light"] {
  --n-accent: #6a48f0;
  --n-accent-hover: #5a3ad6;
  --n-accent-fg: #ffffff;
  --n-ring: #6a48f0;
}`

  const stateCode = `<!-- Style ui-sdk state with attribute selectors, not JS. -->
<Switch class="data-[checked]:bg-accent data-[disabled]:opacity-50" />
<Button class="data-[pending]:cursor-wait">Save</Button>`
</script>

<Section id="overview" title="How the theme works">

Wrappers never hardcode hex colors. They use semantic Tailwind utilities like
`bg-surface`, `text-fg` and `border-line`. Those utilities map, through Tailwind
v4's `@theme inline`, to CSS variables prefixed `--n-`. Changing a variable
changes every component that uses it.

<CodeBlock code={mappingCode} lang="css" />

</Section>

<Section id="tokens" title="The tokens">

These are the real values from `src/app.css`. Use the utility, not the hex, in
your own markup.

| Token | Utility | Dark | Light |
| --- | --- | --- | --- |
| `bg` | `bg-bg` | `#0a0a0b` | `#fbfbfc` |
| `surface` | `bg-surface` | `#121214` | `#ffffff` |
| `elevated` | `bg-elevated` | `#1a1a1e` | `#f4f4f6` |
| `line` | `border-line` | `#26262b` | `#e4e4e8` |
| `line-strong` | `border-line-strong` | `#3a3a41` | `#cfcfd6` |
| `fg` | `text-fg` | `#ededf0` | `#18181b` |
| `muted` | `text-muted` | `#9b9ba3` | `#5c5c66` |
| `faint` | `text-faint` | `#6b6b73` | `#8a8a93` |
| `accent` | `bg-accent / text-accent` | `#3ecf8e` | `#0f9d63` |
| `accent-hover` | `hover:bg-accent-hover` | `#57dca0` | `#0c8552` |
| `accent-fg` | `text-accent-fg` | `#04150d` | `#ffffff` |
| `accent-soft` | `bg-accent-soft` | `#10261c` | `#e3f5ec` |
| `ring` | `outline-ring` | `#3ecf8e` | `#0f9d63` |
| `danger` | `text-danger / bg-danger` | `#f0616d` | `#d64550` |
| `danger-fg` | `text-danger-fg` | `#1a0608` | `#ffffff` |
| `success` | `text-success` | `#3ecf8e` | `#0f9d63` |
| `warning` | `text-warning` | `#e8b339` | `#b9821a` |

</Section>

<Section id="themes" title="Dark and light">

Dark is the default on `:root`. Setting `data-theme="light"` on the html element
flips every variable at once. Use the theme toggle in the top bar to see these
components re-color live.

<CodeBlock code={themeCode} lang="css" />

<DemoShow
  title="Theme-aware components"
  description="Button, Switch and Progress all read the same tokens. Toggle the theme in the top bar — nothing here changes."
  source={themingThemeAwareRaw}
  component={ThemingThemeAware}
/>

<CodeBlock code={toggleCode} lang="ts" />

</Section>

<Section id="customization" title="Customizing">

To rebrand, override the accent variables for both themes in your own
stylesheet. Every accent surface, focus ring and selected state follows
automatically.

<CodeBlock code={recolorCode} lang="css" />

State is styled with data attributes, so your overrides keep working with the
ui-sdk state selectors. You never need to touch component internals to change
color.

<CodeBlock code={stateCode} lang="html" />

</Section>
