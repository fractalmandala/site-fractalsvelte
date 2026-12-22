---
title: "Getting started"
description: "Install negentropy-ui, import its three stylesheets and render a first component."
source: "packages/negentropy-ui/src/docs/guides/getting-started.md"
---
Negentropy UI is a complete SvelteKit component library powered by the Vercel
`ui-sdk`. The ui-sdk supplies the behavior — keyboard navigation, focus
management, selection, dismissal and the ARIA they need — and Negentropy adds a
token-driven theme on top. Wrappers never reimplement behavior; they forward
every prop to the ui-sdk part and add classes and variant props.

A component and its documentation are one. No component is done until its docs
page is real, complete and renders — a script gate enforces that on every
build. The pages you are reading are the proof.

| Tool | Minimum | Why |
| --- | --- | --- |
| Node.js | `20.19+ / 22.12+` | Vite 7 runtime |
| pnpm | `10+` | workspace install and scripts |
| Svelte | `5` | runes: `$props`, `$state`, `$bindable` |
| SvelteKit | `2` | routing and prerender for the docs |
| Tailwind CSS | `4` | the `@theme inline` token mapping |

To use Negentropy UI in your own SvelteKit + Tailwind v4 app, install it from
npm. `svelte ^5` is a peer dependency; the ui-sdk pair and the two class-merging
helpers, `clsx` and `tailwind-merge`, come in as dependencies. There are no
other runtime dependencies.

Import the theme and scan the package in your Tailwind-processed CSS so its
utility classes are generated, then import a component from its subpath (or the
root entry).

In this package, import a wrapper from `#lib/components/<slug>` and compose it;
in your own app, import the same wrapper from
`@fractaldesign/negentropy-ui/<slug>`. Here is a Button in three tones.

Controlled state uses Svelte 5 runes. Bind `checked` with `bind:` and the
wrapper chains the two-way binding through to the ui-sdk part.

- [Theming](https://github.com/fractalmandala/negentropy-ui/blob/main/src/docs/guides/theming.md) — the semantic tokens behind every
  component, dark and light, and how to recolor the whole library.
- [Usage patterns](https://github.com/fractalmandala/negentropy-ui/blob/main/src/docs/guides/patterns.md) — parts, class merging, render and
  children snippets, controlled state and data attributes.
- [Browse components](https://github.com/fractalmandala/negentropy-ui/blob/main/src/docs/pages/button.md) — every component page has
  installation, usage, demos, variants, API and accessibility.
