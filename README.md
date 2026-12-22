# fractalsvelte

name - fractalsvelte
description - The showcase and documentation site for the Fractaldesign Svelte packages.
type - site
gitlink - https://github.com/fractalmandala/site-fractalsvelte
url - https://fractalsvelte.dev

| Package system | npm packages | Published versions |
| --- | --- | --- |
| Fractalstyler | `@fractaldesign/fractalstyler` | 2.2.1 |
| Fractalsvelte UI | `@fractaldesign/fractalsvelte-ui` | 3.0.0 |
| Fractalsvelte Shadcn | `@fractaldesign/fractalsvelte-shadcn` | 0.0.2 |
| Fractalicons | `@fractaldesign/icons`, `@fractaldesign/icons-animated` | 0.1.1, 0.2.0 |
| Negentropy UI | `@fractaldesign/negentropy-ui` | 0.2.0 |


## Design: fractalstyler only

Every page is composed from the [fractalstyler](https://www.npmjs.com/package/@fractaldesign/fractalstyler)
class registry. New pages have no component `<style>` blocks, no inline styles and no
other CSS framework; a few older pages (the fractalstyler overview's scale showcase,
the icon browsers, the mode toggle) still keep scoped `<style>` blocks.

- `src/lib/styles/_00_tokens.sass` configures fractalstyler's tokens: fonts
  (Google Sans Flex; Google Sans Code for code only), the orange theme colour,
  the light and dark palettes, and the fractalpop token colours. It is the only
  file allowed to hold raw colour values.
- `src/lib/styles/_00_fonts.sass` self-hosts Google Sans Flex and Google Sans
  Code from `static/fonts/` (Flex is preloaded in `app.html`).
- `src/lib/styles/_09_own.sass` is the sanctioned extension layer: the dashed
  frame and its caption and corner marks, the hairline shelf, the section
  kicker, and base rules that keep monospace on code only.

The one exception is `og/`, outside `src/`: share-image templates rendered by
satori, which only understands inline styles. Their colours mirror
`_00_tokens.sass` in `og/tokens.ts`.

## Fonts

`fonts/source/` holds the full variable fonts. `pnpm fonts` (needs a `.venv`
with `fonttools` and `brotli`) trims them into `static/fonts/` (Flex: 1.9 MB →
~130 KB, weight and optical size kept) and writes the static TTFs the share
images need into `og/fonts/`.

## SEO

Production URL: `https://fractalsvelte.dev` (`SITE_URL` in `src/lib/seo.ts`).

- Every route's load returns a `seo` object (title ≤60, description ≤160,
  path, breadcrumbs, JSON-LD); `src/lib/components/Seo.svelte` in the layout
  turns it into the title, description, canonical, Open Graph, X card and one
  JSON-LD `@graph` (WebSite + Organization + BreadcrumbList + the page's own
  SoftwareSourceCode / TechArticle / CollectionPage nodes).
- Package pages take their copy from `src/lib/data/projects.json`; guides and
  components derive theirs from the docs indexes (`src/lib/guide-page.ts`,
  `src/lib/component-page.ts`).
- `src/lib/server/pages.ts` lists every page once. It feeds:
  - `/og/<path>.png` — a 1200×630 share image per page (`og/Card.svelte`,
    rendered by `@ethercorps/sveltekit-og` at build time);
  - `/sitemap.xml` (with lastmod from npm publish dates) and `/robots.txt`;
  - `/llms.txt` and `/llms-full.txt` for AI assistants and AI search.
- Icons (`/favicon.png`, `/apple-touch-icon.png`, `/icon-192.png`,
  `/icon-512.png`) come from `og/Icon.svelte`; `/manifest.webmanifest` lists them.

Card text can't contain `&` or `<`: satori-html prints entities literally, so
`pages.ts` swaps them out.

## Routes

| Package | Overview | Guides | Components / browsers |
| --- | --- | --- | --- |
| fractalstyler | `/fractalstyler` | `/fractalstyler/docs/*` (20) | `/fractalstyler/classes` (registry search) |
| fractalsvelte-ui | `/fractalsvelte-ui` | `/fractalsvelte-ui/docs/*` (2) | `/fractalsvelte-ui/*` (50) |
| fractalsvelte-shadcn | `/fractalsvelte-shadcn` | `/fractalsvelte-shadcn/docs/*` (59) | `/fractalsvelte-shadcn/*` (66) |
| fractalicons | `/fractalicons` | `/fractalicons/docs/*` (6), `/fractalicons/animated/docs/*` | `/fractalicons/icons`, `/fractalicons/animated` |
| negentropy-ui | `/negentropy-ui` | `/negentropy-ui/docs/*` (3) | `/negentropy-ui/*` (54) |

`/icons/*` and `/icons-animated/*` answer 308 with the `/fractalicons/…` URL. Page
routes live in `src/routes/(site)`, which holds the site chrome and styles;
`src/routes/(demo)/fractalsvelte-shadcn/demo/*` renders each shadcn example alone,
with only that package's stylesheet, for the iframes on its component pages (its
CSS restyles every element, so it never loads in the site shell). negentropy-ui's
palette is scoped to `[data-negentropy]`, the attribute on each of its demos.

## Docs content

Everything under a package is copied from that package's folder in the monorepo
by `scripts/copy-docs.ts`; a missing source stops the run and names the path.

| Source | Becomes |
| --- | --- |
| Each package's README, from npm | Its overview page (`src/content/readme`) |
| fractalstyler `docs/*.md`, `registry.md`, `skills/fractalstyler-master/SKILL.md` | `src/content/docs/fractalstyler` |
| fractalsvelte-ui `src/workbench`, `src/routes/components/*`, `src/lib/components/*/{api,comments}.md` | `src/lib/vendor/fractalsvelte-ui` (live pages) |
| fractalsvelte-shadcn `docs/content/**` and its `ComponentPreview` examples | `src/content/docs`, `src/content/components`, `src/lib/vendor/fractalsvelte-shadcn/examples` |
| fractalicons `packages/icons/docs`, `ANIMATED-MAP.md` | `src/content/docs/fractalicons` |
| negentropy-ui `src/docs/{pages,guides,data}`, `src/demos`, `src/lib/theme.css` | `src/lib/vendor/negentropy-ui` (live pages, scoped theme) |
| images those pages load | `static/vendor/<package>` |

Indexes: `src/lib/generated/docs.json` (guides) and `src/lib/generated/components.json`
(components, with their sources). Copied pages import the published packages, never
the package folders. negentropy-ui's pages use the site's version of its docs kit,
`src/lib/docs/negentropy-kit`.

```sh
pnpm docs:sync   # both of the below
pnpm docs:copy   # package folders (../../packages, or $FRACTAL_PACKAGES) → src/content, src/lib/vendor, src/lib/generated
pnpm docs:npm    # npm READMEs, versions and descriptions → src/content/readme, src/lib/generated/registry.json
pnpm check:docs  # indexes match the files, sources exist, links resolve to routes
```

Run it after changing a package's docs or publishing, then rebuild.

## Commands

```sh
pnpm dev             # dev server
pnpm build           # prerenders every page, share image and icon (Vercel output)
pnpm check           # svelte-check
pnpm lint:cui        # workspace cui-lint over every .svelte file (it only reads files passed explicitly)
pnpm check:classes   # after build: every class resolves to the registry, the site's styles, or (on a library's pages) that library
pnpm check:docs      # docs indexes, sources and internal links
pnpm check:seo       # after build: titles, descriptions, canonicals, share images, JSON-LD, one h1
pnpm lint            # prettier
```

`fractalstyler lint` is not wired in: in consumer mode (1.2.0) it flags the
registry's own modifiers (`row ycenter`, `a.btn`, `.content-section.narrow-wide`)
and Svelte class expressions, and `fractalstyler lint .` audits the fractalstyler
package itself rather than this project.
