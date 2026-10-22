---
title: "Embeddable page builders: what an Elementor-style editor owes its host"
dek: "A visual page builder inside someone else's app has to hand back persistence, identity, secrets and publishing, and keep only the document model and the editing verbs. unadi does most of that, a Web Maker port shows the opposite design from the inside, and sveltable takes a third position. Measured, with the places where each one leaks."
kind: Review
projects: unadi (packages), websvelter (apps), sveltable (apps)
status: unadi - v0.2.8, MIT, 218 of 222 unit tests pass in a scratch install (2 stale assertions, 2 skipped), one bundle budget exceeded in a clean build; websvelter - source snapshot of a Svelte port of Web Maker, no package.json, 36 of 115 component imports unresolved; sveltable - Svelte frontend over the svelte-surface server, 24 endpoints.
date: 2026-10-21
---

# Embeddable page builders: what an Elementor-style editor owes its host

A page builder does three things that could belong to either side of an integration line. It remembers the page. It speaks for the user when the user asks for help. It draws the result for visitors. In a product where the builder is the whole application, all three belong to the builder: it has its own accounts, its own cloud, its own assistant, its own hosting. In a product where the builder lives inside someone else's application, each of the three has to be handed back to the host, and the builder keeps the part that cannot be handed back, which is the document model and the verbs that edit it.

Three projects in the monorepo sit at different points on that line. unadi is built to be embedded. websvelter is a Svelte port of a code playground that owns everything it touches. sveltable is a design studio whose host is the project folder on disk. I read each of them, ran what could be run, and measured the places where the claim on the label met the behaviour in the browser.

## The contract unadi offers a host

unadi's README opens with its position: an "Elementor-style editing experience while keeping persistence, media storage, auth, dynamic data, and AI provider settings owned by the host app." The embedding guide turns that sentence into a surface. A host imports from four package roots, creates an editor through `createBuilderHostSdk`, and passes in adapters.

Persistence has seven methods: `loadProject`, `saveAutosave`, `saveDraft`, `publish`, `restoreRevision`, `listRevisions`, `getSaveStatus`. Media has five: `listAssets`, `uploadAsset`, `updateAsset`, `deleteAsset`, `resolveAssetUrl`. Permissions are a record where each entry is either `true`, `false` or a string, and the string is the reason shown to the user when the action is denied: `publish: user.canPublish || 'Only publishers can publish.'`. A host extension registers custom elements, binding providers and dynamic providers in one object. The guide says what stays outside: "credentials, database records, object storage keys, and authorization rules remain host concerns."

Save conflicts are part of the contract. A persistence result can carry `conflict: true` with the remote project, a `versionToken` and an `updatedAt`, and the editor then enters a `conflict` save state and offers three resolutions, `overwrite`, `reload` and `keep-local`. That is optimistic concurrency with the policy left to the host's UI, which is the correct division: the host knows what a version token means, and the builder knows what a local edit is worth.

One caution sits in the guide's own words: "The UI treats missing permissions as allowed for backward compatibility. Production hosts must also enforce the same rules server-side." The permission record hides buttons. The security boundary lives in the host's endpoints, and the guide says so.

### What the packages do on their own

A host should be able to trust that an embedded editor does nothing it was not told to do. I searched all five source packages (editor, runtime, core, plugin API, schema, plus the adapter and the Elementor importer) for ambient input and output.

| Capability | Hits in non-test source |
|---|---|
| `fetch(` | 1, in `ai.ts`, the model request |
| `localStorage` | 3 modules: AI settings default adapter, shell layout preferences, one more reader in `ai.ts` |
| `sessionStorage`, `indexedDB`, `document.cookie` | 0 |
| `XMLHttpRequest`, `sendBeacon`, `WebSocket` | 0 |
| `process.env` | 1, a development-mode check |

That is a short list, and it clears the editor of the habits that make embedded widgets unpleasant: no hidden telemetry, no cookies, no sockets. Two items on it need the host's attention. The shell layout preference is harmless, remembering where the user docked a panel. The AI settings adapter is another matter. `createBrowserAiSettingsAdapter` is the default, and it writes the whole settings object, API key included, to `localStorage` as JSON. The settings carry an endpoint URL and headers, so a host can point the editor at its own proxy and keep the real key on the server, and the module ships `redactAiSettings` for debug output. But the default path leaves a plaintext key in the browser, which suits a demo and no production host. A host that wants its key off the client has to supply its own `aiSettings` adapter and an endpoint of its own, and the guide would serve its readers by saying that in the AI section.

### The runtime and the editor are separate downloads

A published page should not ship the editor. The guide lists "editor-only code kept separate from runtime-only routes" among the highlights and ships a smoke host with a published route to prove it. I built that host and walked the client manifest for each route, summing the files each route loads on first paint.

| Route | Chunks | JavaScript (raw) | JavaScript (gzip) | CSS | Deferred imports |
|---|---|---|---|---|---|
| Published page (runtime only) | 7 | 495,752 B | 138,554 B | 16,441 B | 0 |
| Editor | 10 | 1,221,144 B | 348,847 B | 187,489 B | 4 |

About 221 KB of each total is one shared framework chunk. A search through the runtime route's seven chunks for editor markers (`BuilderInspector`, `createBuilderHostSdk`, the AI endpoint path, `localStorage`) found none. The split holds.

The project's own budget test is less happy. `bundle-budgets.test.ts` allows 460,000 raw bytes for the deferred editor chunk, and my clean build produced one of 475,748. That is 3.4% over, and the failure message names the file. I built on Linux from the lockfile, so a Mac build could land a few kilobytes either way, but the margin the test encodes has already been spent. The 0.2.8 changelog records that the budgets were "updated for the current deferred editor and CSS output", so the test is the right instrument and wants another update or a trim.

The unit tests tell a similar small story. Across 40 files, 218 tests pass, 2 fail and 2 skip. Both failures sit in `registry.test.ts` and both are stale assertions that contradict the 0.2.8 changelog: the test expects the container's style stack to be `Background, Border` while the registry now also returns `Border Radius` (the changelog says "Added Border Radius controls for Container and Grid Container"), and it expects no primitive on `background-position`, which the changelog says now has dropdown controls. One more file, the reference studio's bundle-budget test, needs a build to run. The Playwright end-to-end suite, which `embed:validate` includes, I did not run.

## Import, the on-ramp

An editor that lives in a host has to accept the host's existing pages. unadi's `importHtmlPackage` takes pasted HTML and returns a project, a list of warnings and a list of parity gaps, which are the differences it knows about. It also serves the AI, because the assistant's create tool, `add_section_from_html`, runs the same importer. Defects in this function therefore reach pages by two roads.

I wrote a 54-element landing page of the kind a small agency ships: a navigation bar, a two-column hero with a call to action, three cards, a pricing table, a contact form, a video, an iframe, an inline SVG icon, a stylesheet with variables, hover states, a media query and a keyframe animation, and a script. I imported it in jsdom and then rendered the result through the runtime's own server-side path.

The importer's report is candid. It produced 36 nodes: 12 containers, 9 paragraphs, 6 headings, 1 button, 1 image and 7 raw-HTML fallback nodes. The seven are `ul`, `button`, `svg`, `table`, `form`, `video` and `iframe`, each with a warning and a parity gap marked `unsupported`. Scripts are dropped with a diagnostic. `:root` and `body` rules are rescoped to the imported root. The media query survives. `@keyframes fade` is skipped with a warning.

The importer also resolves styles per element. A class like `.nav` has its declarations copied into the node's own base style, and the full stylesheet is kept as scoped custom CSS beside it. Then I rendered the original and the import in headless Chromium at 1200 px and 600 px and compared them.

| Measure | Original, 1200 px | Imported, 1200 px | Original, 600 px | Imported, 600 px |
|---|---|---|---|---|
| Links (`a[href]`) | 5 | 1 | 5 | 1 |
| Navigation children | A, A, A, A | P, P, P, P | A, A, A, A | P, P, P, P |
| Hero columns | 611 px, 509 px | 567 px, 473 px | one column (552 px) | **240 px, 200 px** |
| Page height | 1,031 px | 1,617 px | 1,665 px | 2,168 px |
| Call-to-action background | `#0ea5e9` | `#111827` | | |

Four findings sit in that table, and only two of them came with a warning.

The four navigation links became `<p href="/">` elements. A paragraph with an `href` attribute does nothing when clicked, so the page lost its navigation. No diagnostic mentions it. The call to action, which is also an anchor, fared better and became a button node that renders as an `<a>`, so the importer maps anchors differently according to what they contain.

The hero stopped being responsive. The source says `.hero { grid-template-columns: 1.2fr 1fr }` and, inside `@media (max-width: 720px)`, `.hero { grid-template-columns: 1fr }`. The importer copied the first rule into the hero node's inline style and kept the media query in the custom CSS. Inline declarations outrank any stylesheet rule whatever the selector's specificity, so at 600 px the inline two-column rule wins and the hero stays in two cramped columns. The original collapses to one. Other rules that appear only inside the media query, like `.cards { flex-direction: column }`, still work, because nothing was copied inline for them. The defect needs a property that is set in the base rule and overridden in a media query, which is the usual way responsive CSS is written.

The button lost its colour for a related reason. The inline style on the rendered anchor reads `background: var(--brand); ...; background-color: #111827; border-color: #111827;`. The runtime appends the button element's default longhands after the imported declarations, and a later `background-color` beats an earlier `background` shorthand. The page lost its brand blue to a default.

The page also grew by 57% at desktop width, from 1,031 px to 1,617 px, partly from a 20 px padding on the imported root and partly from the builder's base styles for headings and paragraphs. A builder owes its host a predictable envelope here, and the cheapest way to provide it is a visual diff against the source in the import review step. The review step exists (`reviewHtmlImportPayload` returns diagnostics for confirmation), and the numbers above say what it should add to its checklist: link count, tag mapping, and responsive rules that the import neutralised.

Fixes follow from the causes. Map `<a>` with an `href` to a link-capable node in every case, whatever its children. When a class rule is copied into a node's base style, find the matching rules inside media queries and carry them into the node's `breakpoints` so the two travel together, or leave the property out of the inline copy. Order imported declarations after element defaults. I made no changes in the repository.

## The assistant at the edge

The assistant is the part of a builder most likely to wander, so its design matters more to a host than its prompt does. unadi gives the model a closed list of twenty tools. Six read: inspect the document, inspect the selection, search nodes, list the element registry, list the design system, list documents. One creates, `add_section_from_html`. Thirteen edit: `improve_section_visual_style`, `match_style_from_node`, `rewrite_text_content`, `make_section_responsive`, `apply_brand_palette`, `convert_selection_to_pricing`, `convert_selection_to_hero`, `replace_selected_with_html`, and five node setters for text, background, spacing, typography and link. No tool saves, publishes, uploads media or touches permissions. All of those stay with the host's adapters, and the model has no verb for them.

The loop around the tools is bounded: a default of 6 tool iterations, clamped between 1 and 20, an abort signal checked on every round, and a signature map that recognises a repeated identical call. Create mode exposes only the read tools plus the HTML tool, and edit mode exposes the edit set. The request itself is the one `fetch` in the whole editor, sent to an OpenAI-compatible endpoint named in the settings, and debug mode redacts keys and bearer headers before it prints anything.

The design makes sense because the model works through the same semantic operations a human would use and receives a closed vocabulary. The weak link is the one in the previous section. Creation goes through HTML import, so the importer's rendering gaps are the assistant's rendering gaps, and the quality check, `analyzeGeneratedHtmlQuality`, looks at the generated markup before it reaches the importer, not at the imported result.

## Data comes from the host

Bindings are how the page reaches the host's data without the builder fetching anything. A binding names a target (`prop`, `attribute`, `content` or `style`), a source from a fixed list of ten (`route`, `load`, `site`, `query`, `request`, `collection`, `session`, `component-prop`, `document`, `dynamic`), a path, an optional fallback, optional `before` and `after` strings, and a named transform. Eleven categories (text, rich text, URL, colour, image, media, gallery, number, boolean, object, post meta) tell the inspector which controls to offer.

Because the editor has no network of its own besides the AI call, binding resolution is a pure function of the context the host passes in. I tested three cases on the imported heading with a binding of `site.title` and the fallback "Fallback title". With `siteData: { title: 'Hello from host' }` the page rendered the host's text. With no context at all it rendered the fallback. With `siteData` present but no `title` it rendered the fallback again. None of the three threw. A binding that degrades to its fallback is the property a host most needs, since the data layer is exactly the part it cannot promise the builder will always have.

## The same concerns, owned by the app

websvelter shows the other side of the line from the inside. Its README is a name, a line, and three `TODO` commands. Its source is a Svelte port of Web Maker, a frontend playground by Kushagra Gour: the Help modal credits him by name and links to the Web Maker site, store listing and issue tracker. The tree is 64 Svelte components, 96 TypeScript files and a set of vendored editors and transpilers (CodeMirror, Monaco, Babel, Sass, Less, Stylus, TypeScript, Prettier). It holds no `package.json`, no LICENSE file and no route or entry file.

It is also unfinished, and the numbers say how far. Across the 64 components there are 115 relative imports, and 36 of them point at files that are missing: `../analytics` (10 imports), `./common` (7), `../utils` (4), `../auth` (2), `../firebaseInit` (2), and others. Four components still import Preact, one imports `preact/compat`, one imports `react-inspector`, and 29 import lines pull in `@lingui` for translation macros. The port is somewhere in the middle, and it cannot build as it stands.

What the snapshot does show is where an app-owned builder keeps its concerns, and the map to unadi's adapters is direct.

| Concern | In websvelter (from the imports) | In unadi |
|---|---|---|
| Identity | `Login`, `Profile`, an `auth` module | `permissions` record and the host's session |
| Persistence | Firestore, a `window.db` style store, local storage | seven persistence adapter methods |
| Media | `CloudAssets` on Firebase storage, `LocalAssets` | five media adapter methods |
| Telemetry | `trackEvent` in 10 files | none; the packages contain no beacon |
| Entitlements and money | `ProOnAppModal`, `ProBadge`, `SupportDeveloperModal`, ethical ads | the host's own product, absent from the builder |
| Support and community | feedback board, help modal pointing at the original project's channels | `onError`, `onPublish` and other lifecycle hooks |

Each row in the middle column is something a host could not accept inside an embedded editor, and each has a counterpart in the right column that is a typed interface. The comparison is fair only at the level of concerns, since websvelter is a code playground and unadi edits structured pages, but the shape of the problem is the same.

[Amrit: websvelter's Help modal credits Web Maker's author and the original project's links, and the tree has no LICENSE file. As far as I know Web Maker is MIT licensed, but I did not check the upstream text. If the port is yours to ship, the notice has to travel with it, and the Help modal's links should point somewhere you own. Also, `Support developer`, ad and Pro components remain from upstream; if you keep them, they will advertise the original project.]

## The host that is a folder

sveltable takes neither of those positions. It is a desktop design studio with two canvases and a code editor, and its host is the Svelte project on disk. There is no document format of its own. The page being edited is the source file, and edits arrive through a local server as AST patches (the same technique as essay 13). I counted 24 distinct endpoints the frontend calls, grouped by what they do: project open, close, inspect, example and install; file and tree; draft set, save, revert and resolve, plus a drafts list; patch, edit and inspect; history, variants, pages and new-page; one for the folder browser and one for app state.

Two facts about the backend are worth recording. The server file, `server/app-dist/server.mjs`, is byte for byte identical to svelte-surface's (`cmp` reports no difference), so sveltable is a second frontend, 7,481 lines of Svelte and TypeScript, over an engine that already existed. And the draft endpoints make edits non-destructive: changes are held as drafts until saved, with a diff dialog to compare staged text against the file on disk.

Measured against the contract that unadi offers, the folder as host satisfies a good deal of it by default. Persistence is the file system. Revision is the version-control history the project already has. Permissions are the operating system's. What the studio gives up is embedding. A person cannot place it inside their own web application, because the thing it edits is code on the person's disk and the thing that runs it is a native shell.

## Where the line should sit

The three projects agree on one thing and differ on the rest. The agreement is that the builder owns the editing verbs. In unadi they are the engine and the AI's twenty tools, in sveltable they are the AST edits, and in websvelter they are the editor panes. Everything else moves with the host's shape.

For an embedded builder the line wants to sit at four places. First, persistence and media sit behind adapters with a version token and a conflict path, so the host owns the rules about who can overwrite whom. Second, the model sits behind an endpoint the host controls, with the key on the server, so the default adapter that writes keys to the browser is a development convenience that the guide should mark as one. Third, data arrives through bindings and context, with fallbacks that keep a page rendering when the context is thin, which unadi does. Fourth, the published route ships no editor, and a budget test keeps it so. unadi's measured numbers support the fourth and the third, and the first and second are right in design with a default that wants a warning.

The on-ramp needs a line of its own. An embedded builder will be judged first on how it handles the pages the host already has, because every adoption starts with an import. The importer is candid about what it declines, which is an excellent habit. What it does not yet report is what it changed silently. A paragraph with an `href`, an inline rule that outranks the responsive rule it came from, and a default that outranks the colour a page asked for are quiet failures, and quiet failures are what a host finds after launch.

## What to take from it

Give the host persistence, identity, secrets and publishing, and keep the document model and the verbs that edit it. unadi comes close to that in code, with seven persistence methods, five media methods, a conflict protocol, a binding layer that falls back gracefully, an assistant with twenty tools and no way to save or publish, and a runtime route that carries no editor. Three small things stand between it and the label: stale assertions in two tests, a bundle chunk 3.4% over its own budget, and an HTML importer whose silent failures (links turned into paragraphs, a responsive rule defeated by its own inline copy, a colour overridden by a default) are the most likely thing a first host will meet. websvelter is a reference for what the builder looks like when it owns the application around it, and sveltable shows what the builder looks like when the application around it is a folder. Neither is embeddable, and each one says so in its own way.

[Amrit: should I turn the importer findings, the two stale test assertions and the budget number into a short issue list for unadi? I have probe scripts that reproduce all three importer problems and would attach them.]
