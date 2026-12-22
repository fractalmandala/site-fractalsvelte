---
title: "Theming"
description: "The semantic tokens behind every component, and how to change them."
source: "packages/negentropy-ui/src/docs/guides/theming.md"
---
Negentropy styles with [Fractalstyler](/fractalstyler)
classes. There is no Tailwind and no CSS build step. Components never hardcode a
colour: they use Fractalstyler's roles, such as `--bg-surface`, `--text-primary`,
`--border` and `--theme-color`. `theme.css` defines Negentropy's own palette as
variables prefixed `--n-` and fills every role from it, so changing one palette
variable changes every component that uses it.

Import the three stylesheets once, in this order, in your root layout or app CSS:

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

Light is the default, on `:root`. Setting `data-mode="dark"` on the html element,
or on any container, flips every palette variable at once. This is Fractalstyler's
own mode switch; `data-theme` is a named Fractalstyler palette and is not used for
mode here.

To rebrand, override the accent variables for both modes in your own stylesheet,
loaded after `theme.css`. Every accent surface, focus ring and selected state
follows.

ui-sdk writes each part's `data-slot` (`<component>-<part>`) and its state
attributes (`data-checked`, `data-disabled`, `data-pending` …). To change one
state's look, add a matching selector in your CSS after the three imports. You
never need to touch component internals.
