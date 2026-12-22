---
title: "Theming"
description: "The semantic tokens behind every component, and how to change them."
source: "packages/negentropy-ui/src/docs/guides/theming.md"
---
Wrappers never hardcode hex colors. They use semantic Tailwind utilities like
`bg-surface`, `text-fg` and `border-line`. Those utilities map, through Tailwind
v4's `@theme inline`, to CSS variables prefixed `--n-`. Changing a variable
changes every component that uses it.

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

Dark is the default on `:root`. Setting `data-theme="light"` on the html element
flips every variable at once. Use the theme toggle in the top bar to see these
components re-color live.

To rebrand, override the accent variables for both themes in your own
stylesheet. Every accent surface, focus ring and selected state follows
automatically.

State is styled with data attributes, so your overrides keep working with the
ui-sdk state selectors. You never need to touch component internals to change
color.
