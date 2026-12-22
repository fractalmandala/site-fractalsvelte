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
| Svelte | `5.40` | peer dependency; runes: `$props`, `$state`, `$bindable` |
| Fractalstyler | `2.2` | the classes and roles every component is styled with |
| Node.js | `20.19+ / 22.12+` | Vite 8, to build your app (and this docs site) |
| pnpm | `10+` | only to work on this repo |

There is no Tailwind and no CSS build step.

To use Negentropy UI in your own Svelte 5 or SvelteKit app, install it from npm
with Fractalstyler. `svelte ^5` is a peer dependency; the ui-sdk pair, `clsx` and
Fractalstyler come in as dependencies. Your app imports Fractalstyler's
stylesheet itself, so install it alongside: strict installers such as pnpm do
not expose a dependency's dependencies to your app.

Import the three stylesheets once, in this order. `fractalstyler.css` resets
native button and input paint and styles the ui-sdk states, so it goes last.
Then import a component from its subpath (or the root entry).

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
